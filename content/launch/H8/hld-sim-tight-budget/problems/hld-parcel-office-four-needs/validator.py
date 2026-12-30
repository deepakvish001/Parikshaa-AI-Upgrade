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
t = ints(1, 1, 8)[0]
names = {"scans": (1, 100000), "scan_us": (1, 10000), "batch_us": (1, 100000), "limit_ms": (1, 10000), "lose": (0, 20000), "total_gb": (1, 10**6), "disk_gb": (1, 20000), "machine_price": (1, 10000), "disk_price": (1, 10000), "budget": (1, 10**6)}
for _ in range(t):
    c = json.loads(line())
    need(set(c) == set(names) | {"zips"}, "the names of a need")
    for k, (lo, hi) in names.items():
        need(type(c[k]) is int and lo <= c[k] <= hi, f"{k} out of range")
    z = c["zips"]
    need(1 <= len(z) <= 5 and z[0] == [100, 0], "zips starts with 100, 0 and has at most 5 rows")
    need(all(a[0] > b[0] and a[1] < b[1] for a, b in zip(z, z[1:])) and z[-1][0] >= 1 and z[-1][1] <= 10000, "left falls and us rises")

need(AT == len(DATA), "extra lines at the end")
