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
names = {"public": (1, 50000), "members": (1, 5000), "ram_mb": (512, 65536), "worker_mb": (16, 1024), "hit_ms": (1, 20), "miss_ms": (2, 500), "member_ms": (1, 500), "member_queries": (0, 20), "db_limit": (1, 100000), "member_limit_ms": (1, 5000), "server_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"hits"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["hit_ms"] < c["miss_ms"], "a miss takes longer than a hit")
    h = c["hits"]
    need(1 <= len(h) <= 8 and h[0] == [0, 0], "hits starts with 0, 0 and has at most 8 rows")
    need(all(a[0] < b[0] and a[1] < b[1] for a, b in zip(h, h[1:])) and h[-1][0] <= 65536 and h[-1][1] <= 99, "hits rises, to at most 65536 MB and 99 percent")

need(AT == len(DATA), "extra lines at the end")
