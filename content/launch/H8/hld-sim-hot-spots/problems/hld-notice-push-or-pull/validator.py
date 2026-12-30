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
t = ints(1, 1, 20)[0]
names = {"users": (1, 10**7), "opens": (1, 100000), "node_ops": (100, 50000), "read_ms": (1, 20), "write_ms": (1, 20), "open_ms": (1, 1000), "reach_s": (1, 3600), "worker_price": (1, 1000), "node_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"groups"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    g = c["groups"]
    need(1 <= len(g) <= 8 and all(len(r) == 3 and all(type(x) is int for x in r) for r in g), "1 to 8 groups of three numbers")
    need(all(1 <= f <= c["users"] and 1 <= a <= 100000 and 1 <= p <= 100000 for f, a, p in g), "a group out of range")
    need(all(a[0] < b[0] for a, b in zip(g, g[1:])), "followers rise")

need(AT == len(DATA), "extra lines at the end")
