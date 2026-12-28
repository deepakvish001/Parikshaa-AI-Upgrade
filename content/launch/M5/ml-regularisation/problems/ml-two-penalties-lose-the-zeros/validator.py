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
total = repeats = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 6, "a case starts with n d lam mix step steps")
    n, d, lam, mix, step, steps = int(head[0]), int(head[1]), float(head[2]), float(head[3]), float(head[4]), int(head[5])
    need(1 <= n <= 2000 and 1 <= d <= 200 and 1 <= steps <= 3000, "n, d or steps is out of range")
    need(0 <= lam <= 1000 and 0 <= mix <= 1 and 0.000001 <= step <= 1, "lam, mix or step is out of range")
    total += n * d
    repeats += steps
    squares = 0
    for _ in range(n):
        row = [float(v) for v in line().split()]
        need(len(row) == d and all(-10 <= v <= 10 for v in row), "d numbers from -10 to 10")
        squares += sum(v * v for v in row)
    need(step * squares / n <= 1 + 1e-9, "the step is too large for X")
    row = line().split()
    need(len(row) == n and all(-100 <= float(v) <= 100 for v in row), "n numbers from -100 to 100")
need(total <= 100000 and repeats <= 6000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
