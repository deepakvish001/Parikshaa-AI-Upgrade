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
    n, d, steps = ints(3, 1, 2000)
    need(d <= 100 and steps <= 1000, "d is at most 100 and steps at most 1000")
    total += n * d
    pair = [float(x) for x in line().split()]
    need(len(pair) == 2 and pair[0] > 0 and 0 <= pair[1] <= 0.99, "lr above 0 and mu from 0 to 0.99")
    squares = 0.0
    for r in range(n + 2):
        row = [float(x) for x in line().split()]
        need(len(row) == (n if r == 1 else d) and all(-100 <= x <= 100 for x in row), "a row of numbers from -100 to 100")
        if r > 1:
            squares += sum(x * x for x in row)
    need(pair[0] * squares / n <= 1 + 1e-9, "lr times the mean square size is at most 1")
need(total <= 100000, "the sum of n times d is at most 100000")

need(AT == len(DATA), "extra lines at the end")
