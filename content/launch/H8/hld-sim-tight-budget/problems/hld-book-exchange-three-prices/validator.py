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
t = ints(1, 1, 40)[0]
names = {"pages": (1, 200000), "searches": (0, 20000), "writes": (0, 20000), "search_units": (1, 50), "write_units": (1, 50), "db_ms": (1, 1000), "apply_ms": (1, 1000), "limit_ms": (1, 1000), "lag_limit_ms": (1, 10000), "gb_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"machines", "hits"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    h, ms = c["hits"], c["machines"]
    need(1 <= len(h) <= 8 and h[0] == [0, 0], "hits starts with 0, 0 and has at most 8 rows")
    need(all(a[0] < b[0] and a[1] < b[1] for a, b in zip(h, h[1:])) and h[-1][0] <= 512 and h[-1][1] <= 99, "hits rises")
    need(1 <= len(ms) <= 6 and all(a[0] < b[0] and a[1] < b[1] for a, b in zip(ms, ms[1:])), "machines rise")
    need(all(500 <= u <= 200000 and 1 <= p <= 10000 for u, p in ms), "machines in range")

need(AT == len(DATA), "extra lines at the end")
