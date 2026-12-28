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
    head = line().split()
    need(len(head) == 6, "six numbers")
    n, m, steps = map(int, head[:3])
    lo, hi, x0 = map(float, head[3:])
    need(1 <= n <= 30000 and 1 <= m <= 8 and 1 <= steps <= 60, "n, m and steps in range")
    need(-10 <= lo < x0 < hi <= 10, "lo, x0, hi in order")
    total += n
    c = [float(v) for v in line().split()]
    need(len(c) == m + 1 and all(abs(v) <= 100 for v in c), "m + 1 numbers of c")
    ys = [float(v) for v in line().split()]
    a, b = (sum(k * x ** i for i, k in enumerate(c)) for x in (lo, hi))
    a, b = min(a, b), max(a, b)
    need(len(ys) == n and all(abs(v) <= 100000 and a < v < b for v in ys), "n readings between the ends")
need(total <= 30000, "the sum of n is at most 30000")

need(AT == len(DATA), "extra lines at the end")
