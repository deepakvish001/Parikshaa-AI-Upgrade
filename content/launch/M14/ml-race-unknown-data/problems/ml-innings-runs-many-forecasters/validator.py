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


def numbers(count):
    row = [float(x) for x in line().split()]
    need(len(row) == count and all(-9999 <= x <= 9999 for x in row), "the right count of numbers, each at most 9999 in size")


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    seed, kind, n, q, m = ints(5, 0, 10 ** 9)
    need(kind <= 2 and 50 <= n <= 2000 and 20 <= q <= 2000 and 5 <= m <= 12, "sizes within the limits")
    total += n + q
    for _ in range(n):
        numbers(m + 1)
    for _ in range(q):
        numbers(m)
need(total <= 8000, "the sum of n + q is at most 8000")

need(AT == len(DATA), "extra lines at the end")
