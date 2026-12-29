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
t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"kinds", "steps", "crashes"} and len(c["steps"]) <= 30 and len(c["crashes"]) <= 20, "kinds, steps and crashes")
    need(all(k in ("read", "key", "find", "blind") for k in c["kinds"].values()), "a kind")
    need(all(s["tool"] in c["kinds"] and isinstance(s["args"], dict) for s in c["steps"]), "a step")
    need(all(1 <= x["call"] <= 60 and x["when"] in ("before", "after") for x in c["crashes"]), "a crash")
    need(len({x["call"] for x in c["crashes"]}) == len(c["crashes"]), "one crash for a call")

need(AT == len(DATA), "extra lines at the end")
