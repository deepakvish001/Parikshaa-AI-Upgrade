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
names = {"server_units": (100, 20000), "miss_units": (1, 10), "shard_rps": (100, 20000), "shard_gb": (1, 4000), "link_bytes": (1, 2000), "keep_days": (1, 1500), "server_price": (1, 1000), "gb_price": (1, 1000), "shard_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"hits", "day"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    d = c["day"]
    need(1 <= len(d) <= 6 and all(len(r) == 3 and all(type(x) is int for x in r) for r in d), "day has 1 to 6 rows of three")
    need(all(1 <= h <= 24 and 0 <= r <= 200000 and 0 <= w <= 5000 for h, r, w in d) and sum(r[0] for r in d) == 24, "the hours add up to 24")
    h = c["hits"]
    need(1 <= len(h) <= 6 and h[0] == [0, 0], "hits starts with 0, 0 and has at most 6 rows")
    need(all(a[0] < b[0] and a[1] < b[1] for a, b in zip(h, h[1:])) and h[-1][0] <= 256 and h[-1][1] <= 99, "hits rises, to at most 256 GB and 99 percent")

need(AT == len(DATA), "extra lines at the end")
