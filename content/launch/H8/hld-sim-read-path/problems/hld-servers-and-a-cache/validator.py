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
t = ints(1, 1, 10)[0]
names = {"titles_per_gb": (100, 50000), "hit_ms": (1, 10), "miss_ms": (2, 100), "db_limit": (1, 20000), "server_price": (1, 1000), "gb_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"shelves"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(c["hit_ms"] < c["miss_ms"], "a miss is more work than a hit")
    s = c["shelves"]
    need(1 <= len(s) <= 6 and all(len(x) == 2 and type(x[0]) is int and type(x[1]) is int for x in s), "1 to 6 shelves of 2 numbers")
    need(all(1 <= a <= 2000000 and 1 <= b <= 50000 for a, b in s), "a shelf out of range")
    need(all(x[1] * y[0] >= y[1] * x[0] for x, y in zip(s, s[1:])), "the most read titles come first")

need(AT == len(DATA), "extra lines at the end")
