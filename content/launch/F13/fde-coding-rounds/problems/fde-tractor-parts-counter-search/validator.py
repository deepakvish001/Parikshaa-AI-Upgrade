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
    need(set(c) == {"parts", "queries", "limit"} and 1 <= c["limit"] <= 50, "parts, queries and limit")
    need(len(c["parts"]) <= 150 and len(c["queries"]) <= 20, "too many")
    need(len({p["code"] for p in c["parts"]}) == len(c["parts"]), "a code twice")
    for p in c["parts"]:
        need(set(p) == {"code", "name", "note", "fits", "price"} and 1 <= p["price"] <= 10000000, "a part")
    for q in c["queries"]:
        need(len(q) <= 100 and "\t" not in q, "a query")
        for x in q.split():
            need(not x.lower().startswith("max:") or re.fullmatch("max:[0-9]{1,6}", x), "max:")
            need(not x.lower().startswith("fits:") or re.fullmatch(r"fits:\S+", x) and x == x.lower(), "fits:")

need(AT == len(DATA), "extra lines at the end")
