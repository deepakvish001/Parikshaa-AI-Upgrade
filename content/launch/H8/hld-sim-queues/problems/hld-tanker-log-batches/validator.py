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
t = ints(1, 1, 4)[0]
names = {"fixed_ms": (1, 100), "log_us": (10, 2000), "limit_ms": (20, 5000), "max_lost": (1, 1000), "writer_price": (1, 10000), "write_price": (1, 10000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"hours"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    h = c["hours"]
    need(1 <= len(h) <= 4 and all(len(r) == 2 and all(type(x) is int and x >= 1 for x in r) for r in h), "rows of hours")
    need(all(r[0] <= 5000 for r in h) and sum(r[1] for r in h) == 24, "rates up to 5000, counts together 24")

need(AT == len(DATA), "extra lines at the end")
