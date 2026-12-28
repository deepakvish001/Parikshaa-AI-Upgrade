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
    n, m, d, r = ints(4, 0, 20000)
    need(n >= 1 and 1 <= m <= 4000 and 1 <= d <= 8 and r <= 300, "n, m, d or r is out of range")
    total += n * m
    for _ in range(n):
        row = ints(d + 1, 0, 100)
        need(max(row[:d]) <= 99, "a count is at most 99")
    for _ in range(m):
        ints(d, 0, 99)
need(total <= 80000000, "the sum of n * m is at most 80000000")

need(AT == len(DATA), "extra lines at the end")
