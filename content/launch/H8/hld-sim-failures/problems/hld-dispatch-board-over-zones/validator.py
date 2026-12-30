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
t = ints(1, 1, 50)[0]
names = {"calls": (1, 100000), "server_rps": (100, 5000), "zone_fee": (0, 1000), "limit_ms": (1, 200), "budget": (1, 10**5)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"price", "ms"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    for k, hi in (("price", 1000), ("ms", 200)):
        need(list(c[k]) == ["a", "b", "c"] and all(type(v) is int and 1 <= v <= hi for v in c[k].values()), f"{k} has a number for each of the three zones")

need(AT == len(DATA), "extra lines at the end")
