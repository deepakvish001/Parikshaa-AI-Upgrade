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
t = ints(1, 1, 30)[0]
names = {"views": (1, 50000), "bookings": (1, 5000), "server_rps": (100, 5000), "pages": (1, 2000), "fresh_s": (1, 120), "read_ms": (1, 200), "write_ms": (1, 200), "core_conns": (1, 100), "server_price": (1, 1000), "core_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"design"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    d, limits = c["design"], {"servers": (1, 60), "pool": (1, 50), "cache_s": (0, c["fresh_s"]), "replicas": (0, 8), "cores": (1, 64)}
    need(set(d) == set(limits) and all(type(d[k]) is int and lo <= d[k] <= hi for k, (lo, hi) in limits.items()), "the design handed over is out of range")

need(AT == len(DATA), "extra lines at the end")
