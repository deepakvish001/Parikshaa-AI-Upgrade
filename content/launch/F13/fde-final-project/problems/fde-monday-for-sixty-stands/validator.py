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
PARTS = {"export", "master", "sent", "cards", "trouble", "rules", "golden", "moves", "verdicts", "log", "day"}
CARD = {"place", "permit", "valid_till", "cycles", "allowed", "open", "version"}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == PARTS and len(c["export"]) <= 20000, "the eleven parts of a case")
    need(1 <= len(c["master"]) <= 60 and len({m["id"] for m in c["master"]}) == len(c["master"]), "1 to 60 records with different ids")
    need(re.fullmatch("[0-9]{4}-[0-9]{2}-[0-9]{2}", c["day"]), "a day such as 2026-12-01")
    need(all(set(x) == CARD for x in c["cards"].values()) and all(set(x) <= CARD - {"version"} for x in c["sent"].values()), "cards or sent")
    need(all(len(x) <= 10 for x in c["trouble"].values()), "at most 10 entries of trouble")
    need(1 <= len(c["rules"]) <= 8 and 1 <= len(c["golden"]) <= 60 and len({x["question"] for x in c["golden"]}) == len(c["golden"]), "rules and golden")
    need(all(1 <= len(x["replies"]) <= 6 for x in c["golden"]), "1 to 6 replies")
    need(len(c["moves"]) <= 20 and len(c["verdicts"]) <= 20 and len(c["log"]) <= 60, "moves, verdicts or log")
    need(all(set(e) in ({"ask", "yes"}, {"write", "cycles"}) for e in c["log"]), "an entry of the log")

need(AT == len(DATA), "extra lines at the end")
