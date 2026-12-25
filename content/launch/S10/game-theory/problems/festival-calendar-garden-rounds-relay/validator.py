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


n, m, d, q = ints(4, 0, 40000)
need(1 <= n <= 20000 and 1 <= d <= 20000 and 1 <= q <= 20000, "sizes out of range")
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a < b, "a path must go to a larger bed")
ints(d, 1, n)
for _ in range(q):
    a, b = ints(2, 1, d)
    need(a <= b, "l must not be above r")

need(AT == len(DATA), "extra lines at the end")
