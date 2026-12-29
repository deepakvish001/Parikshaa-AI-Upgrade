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
t = ints(1, 1, 100)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"tools", "calls", "limit"} and 1 <= c["limit"] <= 60, "tools, calls and limit")
    need(1 <= len(c["tools"]) <= 12 and len(c["calls"]) <= 60, "too many tools or calls")
    need(len({x["id"] for x in c["calls"]}) == len(c["calls"]), "an ID twice")
    for x in c["tools"].values():
        need(len(x["reads"]) <= 4 and len(x["writes"]) <= 4 and all(len(p) == 2 for p in x["reads"] + x["writes"]), "pairs")
    for x in c["calls"]:
        need(x["tool"] in c["tools"] and all(v is None or isinstance(v, str) for v in x["args"].values()), "a call")

need(AT == len(DATA), "extra lines at the end")
