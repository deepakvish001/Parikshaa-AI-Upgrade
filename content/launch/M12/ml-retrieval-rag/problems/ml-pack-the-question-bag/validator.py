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
    n, L, d, a, m, budget, tag, cap = ints(8, 0, 20000)
    need(1 <= m <= n <= 500 and 1 <= L <= 40 and 1 <= d <= 8 and 1 <= a <= 12, "sizes")
    need(tag <= 50 and 1 <= cap <= 500, "tag and cap")
    total += n * L * d
    ints(a * d, -1000, 1000)
    for _ in range(n):
        row = ints(3 + L * d, -1000, 1000000)
        need(row[0] >= 0 and 1 <= row[1] <= 1000 and 1 <= row[2] <= L, "first, book, count")
        need(max(row[3:]) <= 1000, "a vector number is at most 1000")
need(total <= 100000, "the sum of n * L * d is at most 100000")

need(AT == len(DATA), "extra lines at the end")
