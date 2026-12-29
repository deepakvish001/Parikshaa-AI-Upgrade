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
    need(set(c) == {"checks", "sample"} and 1 <= len(c["checks"]) <= 8 and len(c["sample"]) <= 200, "1 to 8 checks, at most 200 messages")
    after = {x["name"]: x["after"] for x in c["checks"]}
    need(len(after) == len(c["checks"]), "names differ")
    for x in c["checks"]:
        need(1 <= x["paise"] <= 5000 and (x["after"] is None or x["after"] in after), "price and after")
        a, steps = x["after"], 0
        while a is not None:
            a, steps = after[a], steps + 1
            need(steps <= 8, "no circle")
    need(all(set(m) <= set(after) for m in c["sample"]), "known names in the sample")

need(AT == len(DATA), "extra lines at the end")
