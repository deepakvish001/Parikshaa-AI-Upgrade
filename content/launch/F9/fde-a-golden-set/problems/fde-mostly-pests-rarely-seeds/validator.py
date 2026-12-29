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
total = 0
for _ in range(t):
    c = json.loads(line())
    need(set(c) == {"places", "least", "calls"}, "places, least and calls")
    need(1 <= len(c["calls"]) <= 2000, "1 to 2000 calls")
    total += len(c["calls"])
    need(len({x["id"] for x in c["calls"]}) == len(c["calls"]), "ids differ")
    for x in c["calls"]:
        need(set(x) == {"id", "at", "kind"} and len(x["at"]) == 16 and x["kind"], "id, at and kind")
    need(0 <= c["least"] <= c["places"] <= 2000, "0 <= least <= places <= 2000")
    need(c["places"] >= c["least"] * len({x["kind"] for x in c["calls"]}), "enough places for the least of every kind")
need(total <= 12000, "at most 12000 calls")

need(AT == len(DATA), "extra lines at the end")
