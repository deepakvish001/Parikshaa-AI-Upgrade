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
size = scores = 0
for _ in range(t):
    m, n, d, base = ints(4, 1, 100000)
    need(m <= 600 and n <= 600, "m and n are at most 600")
    need(2 <= d <= 64 and d % 2 == 0 and base >= 2, "d even from 2 to 64, base at least 2")
    size += (m + n) * d
    scores += m * n
    ints(m, 0, 20000)
    ints(n, 0, 20000)
    for _ in range(m + n):
        got = [float(x) for x in line().split()]
        need(len(got) == d and all(-10 <= x <= 10 for x in got), "d numbers from -10 to 10")
need(size <= 40000 and scores <= 40000, "the sums of (m + n) * d and of m * n are at most 40000")

need(AT == len(DATA), "extra lines at the end")
