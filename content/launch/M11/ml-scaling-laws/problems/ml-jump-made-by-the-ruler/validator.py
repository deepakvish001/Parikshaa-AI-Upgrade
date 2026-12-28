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
    a, b, c = line().split()
    n, m, c = int(a), int(b), float(c)
    need(2 <= n <= 2000 and 1 <= m <= 1000 and 0.0001 <= c <= 0.9999, "n, m or c is out of its limits")
    total += n * m
    sizes = ints(n, 1, 10 ** 12)
    p = [float(x) for x in line().split()]
    need(len(p) == n and 0.0001 <= p[0] and p[-1] <= 1, "n shares from 0.0001 to 1")
    need(all(x < y for x, y in zip(sizes, sizes[1:])) and all(x < y for x, y in zip(p, p[1:])), "sizes and shares rise")
    for k in ints(m, 1, 5000):
        need(abs(p[-1] ** k - c) > 1e-9, "the last value is too close to the mark")
need(total <= 2000000, "the sum of n m is at most 2000000")

need(AT == len(DATA), "extra lines at the end")
