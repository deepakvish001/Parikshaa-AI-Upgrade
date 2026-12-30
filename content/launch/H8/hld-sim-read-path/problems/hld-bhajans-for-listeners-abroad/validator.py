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
t = ints(1, 1, 15)[0]
names = {"hit_percent": (1, 99), "server_rps": (50, 5000), "serve_ms": (1, 200), "near_limit_ms": (1, 2000), "far_limit_ms": (1, 2000), "server_price": (1, 1000), "budget": (1, 10**6)}
region = {"rps": (1, 20000), "origin_ms": (2, 500), "edge_ms": (1, 499), "cdn_price": (1, 1000)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"near", "far"}, "the names of a need")
    for part, wanted in ((c, names), (c["near"], region), (c["far"], region)):
        need(part is c or set(part) == set(region), "the names of a region")
        for k, (lo, hi) in wanted.items():
            need(type(part[k]) is int and lo <= part[k] <= hi, f"{k} out of range")
    need(all(c[r]["edge_ms"] < c[r]["origin_ms"] for r in ("near", "far")), "the edge is closer than the origin")

need(AT == len(DATA), "extra lines at the end")
