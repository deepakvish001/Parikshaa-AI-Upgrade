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
    n, m, s, c, q, k = ints(6, 1, 5000)
    need(k <= min(n, 20) and m <= 8 and s <= 4 and c <= 64 and q <= 20, "sizes")
    total += n * m * s
    for _ in range(m * c):
        ints(s, -1000, 1000)
    for _ in range(n + q):
        ints(m * s, -1000, 1000)
need(total <= 80000, "the sum of n * m * s is at most 80000")

need(AT == len(DATA), "extra lines at the end")
