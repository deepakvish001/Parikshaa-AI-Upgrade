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


def sixteenths(count, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(lo <= v <= hi and v * 16 == int(v * 16) for v in row), "multiples of 0.0625 in range")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n, k, d and r")
    n, k, d, r = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 20000 and 1 <= k <= 50 and 1 <= d <= 8, "sizes in range")
    need(0 < r <= 10 and r * 16 == int(r * 16), "r in range")
    total += n * d
    need(total <= 60000, "the sum of n times d is at most 60000")
    for _ in range(k):
        sixteenths(d, -1000, 1000)
    sixteenths(k, 0.0625, 100)
    for _ in range(n):
        sixteenths(d, -1000, 1000)

need(AT == len(DATA), "extra lines at the end")
