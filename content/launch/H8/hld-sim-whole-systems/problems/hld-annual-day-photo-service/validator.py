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
names = {"copies_hour": (100, 20000), "wait_hours": (0, 6), "cdn_percent": (0, 99), "origin_gb": (1, 100000), "fast_percent": (0, 100), "resizer_price": (1, 100000), "hot_price": (1, 100000), "cold_price": (1, 100000), "cdn_price": (1, 100000), "fetch_price": (1, 100000), "budget": (1, 10**9)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"uploads", "views", "table"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    need(1 <= len(c["uploads"]) <= 24 and all(type(x) is int and 0 <= x <= 200000 for x in c["uploads"]), "uploads")
    need(1 <= len(c["views"]) <= 14 and all(type(x) is int and 0 <= x <= 20000 for x in c["views"]), "views")
    b = c["table"]
    need(len(b) == 4 and all(len(r) == 2 and all(type(x) is int and 10 <= x <= 5000 for x in r) for r in b), "table has 4 rows of two")
    need(all(p[0] < q[0] and p[1] > q[1] for p, q in zip(b, b[1:])), "store_kb rises and view_kb falls")

need(AT == len(DATA), "extra lines at the end")
