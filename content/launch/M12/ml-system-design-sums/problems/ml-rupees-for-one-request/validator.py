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


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 6, "six values in the first line of a case")
    n, least = int(row[0]), int(row[3])
    need(1 <= n <= 20000 and 0 <= least <= 100, "n or least out of range")
    need(0 <= float(row[1]) <= 1 and 0.05 <= float(row[2]) <= 1, "hit or busy out of range")
    need(0 <= float(row[4]) <= 5000 and 0 <= float(row[5]) <= 100, "rent or look out of range")
    total += n
    a, b, c, d = ints(4, 0, 100000)
    need(a <= 10000 and b <= 10000 and c >= 10 and d >= 10, "tokens or speeds out of range")
    load = line().split()
    need(len(load) == n and all(0 <= float(v) <= 1000 for v in load), "n loads from 0 to 1000")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
