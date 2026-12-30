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
names = {"gb_day": (1, 1000), "keep_days": (2, 180), "hot_room": (0, 200000), "hot_percent": (0, 100), "limit_ms": (1, 20000), "warm_min": (0, 180), "budget": (1, 10**12)}
lists = {"read_ms": (1, 20000), "price": (1, 1000), "fee": (0, 100)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | set(lists) | {"reads"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    for k, (lo, hi) in lists.items():
        need(len(c[k]) == 3 and all(type(x) is int and lo <= x <= hi for x in c[k]), f"{k} has three whole numbers in its range")
    r = c["reads"]
    need(1 <= len(r) <= 10 and r[0][0] == 0 and r[-1][0] < c["keep_days"], "rows of reads")
    need(all(a[0] < b[0] for a, b in zip(r, r[1:])) and all(1 <= x[1] <= 10**6 for x in r), "ages rise, counts in range")

need(AT == len(DATA), "extra lines at the end")
