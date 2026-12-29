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
from datetime import datetime
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"need", "desks"} and 1 <= c["need"] <= 1000 and 1 <= len(c["desks"]) <= 8, "need and desks")
    need(len({d["name"] for d in c["desks"]}) == len(c["desks"]), "desks have different names")
    for desk in c["desks"]:
        need(1 <= len(desk["pages"]) <= 20 and all(len(p) <= 20 for p in desk["pages"]), "pages out of range")
        moments = [datetime.fromisoformat(m["at"].replace("Z", "+00:00")) for p in desk["pages"] for m in p]
        need(all(m.tzinfo is not None for m in moments), "every time has its distance from UTC")
        need(all(a <= b for a, b in zip(moments, moments[1:])), "a desk's moves are in order")

need(AT == len(DATA), "extra lines at the end")
