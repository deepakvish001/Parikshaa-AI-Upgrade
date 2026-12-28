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
draws = cells = 0
for _ in range(t):
    T, m, n, C = ints(4, 1, 2000)
    need(T <= 300 and 2 <= C <= 6, "at most 300 trees, 2 to 6 classes")
    draws += T * m
    cells += T * n
    need(draws <= 60000 and cells <= 60000, "the sums of T * m and T * n are at most 60000")
    for _ in range(T):
        ints(m, 0, n - 1)
    for _ in range(T):
        ints(n, 0, C - 1)
    ints(n, 0, C - 1)

need(AT == len(DATA), "extra lines at the end")
