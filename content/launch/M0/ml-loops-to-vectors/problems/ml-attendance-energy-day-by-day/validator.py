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


def halves(size, lo, hi):
    row = line().split()
    need(len(row) == size and all(lo <= float(v) <= hi and float(v) * 2 == int(float(v) * 2) for v in row), "numbers in range, in steps of 0.5")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    days, n, cap = ints(3, 1, 20000)
    need(cap <= 1000, "cap is at most 1000")
    total += days * n
    halves(n, 0, cap)
    for _ in range(days):
        halves(n, -1000, 1000)
need(total <= 60000, "the sum of T times n is at most 60000")

need(AT == len(DATA), "extra lines at the end")
