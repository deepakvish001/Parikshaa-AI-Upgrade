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
names = {"payments": (1, 5000), "copy_ms": (0, 500), "gap_ms": (0, 1000), "wait_ms": (100, 20000), "paid_of_10000": (5000, 9999), "bank_calls": (1, 50000), "workers": (1, 500), "server_price": (1, 1000), "zone_price": (1, 1000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"answers"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    h = c["answers"]
    need(1 <= len(h) <= 8, "1 to 8 rows of answers")
    need(all(a % 100 == 0 and 100 <= a <= 5000 and 1 <= b <= 99 for a, b in h), "a row of answers out of range")
    need(all(a[0] < b[0] and a[1] < b[1] for a, b in zip(h, h[1:])), "answers must rise")

need(AT == len(DATA), "extra lines at the end")
