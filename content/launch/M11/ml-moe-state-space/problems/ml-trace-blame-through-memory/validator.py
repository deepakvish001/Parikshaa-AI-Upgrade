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


def row(size, lo, hi):
    r = [float(v) for v in line().split()]
    need(len(r) == size and all(lo <= v <= hi for v in r), "a row of numbers in range")


t = ints(1, 1, 50)[0]
total = 0
for _ in range(t):
    T, N = ints(2, 1, 20000)
    need(N <= 8, "N is at most 8")
    total += T
    row(T, -3, 3)
    row(T, -5, 5)
    row(T, 0.001, 2)
    row(N, -5, 0)
    row(N, -3, 3)
    row(N, -3, 3)
need(total <= 20000, "the sum of T is at most 20000")

need(AT == len(DATA), "extra lines at the end")
