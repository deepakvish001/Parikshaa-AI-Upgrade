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


def fine(v):
    return v is None or type(v) in (int, bool, str) or type(v) is list and all(type(x) is int for x in v)


t = ints(1, 1, 200)[0]
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"before", "after", "hidden"}, "before, after and hidden")
    for side in (c["before"], c["after"]):
        need(set(side) == {"common", "zones"} and len(side["common"]) <= 20 and len(side["zones"]) <= 31, "common and zones")
        need(len({z["id"] for z in side["zones"]}) == len(side["zones"]), "an id twice")
        for d in [side["common"]] + side["zones"]:
            need(len(d) <= 21 and all("." not in k and fine(v) for k, v in d.items()), "a name or a value")
    need("id" not in c["hidden"] and "id" not in c["before"]["common"] and "id" not in c["after"]["common"], "id is no setting")

need(AT == len(DATA), "extra lines at the end")
