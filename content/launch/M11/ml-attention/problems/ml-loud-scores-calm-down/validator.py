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
total = size = 0
for _ in range(t):
    m, n, d = ints(3, 1, 1000)
    need(d <= 256, "d is at most 256")
    total += m * n
    size += (m + n) * d
    for _ in range(m + n):
        got = [float(x) for x in line().split()]
        need(len(got) == d and all(-100 <= x <= 100 for x in got), "a row of d numbers from -100 to 100")
need(total <= 200000, "the sum of m * n is at most 200000")
need(size <= 80000, "the sum of (m + n) * d is at most 80000")

need(AT == len(DATA), "extra lines at the end")
