import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import json
import re
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"export", "master", "day", "moves", "verdicts"} and len(c["export"]) <= 20000, "export, master, day, moves and verdicts")
    need(1 <= len(c["master"]) <= 60 and len({m["id"] for m in c["master"]}) == len(c["master"]), "1 to 60 records with different ids")
    need(re.fullmatch("[0-9]{4}-[0-9]{2}-[0-9]{2}", c["day"]), "a day such as 2026-12-01")
    need(len(c["moves"]) <= 20 and len(c["verdicts"]) <= 20, "at most 20 moves and verdicts")
    for m in c["moves"]:
        keys = {"say": {"do", "text"}, "look": {"do", "stand"}, "move": {"do", "from", "to", "cycles"}}.get(m["do"])
        need(keys is None or set(m) == keys, "a move has other parts")
        need(isinstance(m.get("cycles"), (int, float, str, type(None))) and not isinstance(m.get("cycles"), bool), "cycles of a move")
    for v in c["verdicts"]:
        need(isinstance(v["yes"], bool) and set(v) <= {"yes", "meanwhile"}, "yes and perhaps meanwhile")

need(AT == len(DATA), "extra lines at the end")
