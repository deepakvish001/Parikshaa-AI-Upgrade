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
    row = line().split()
    need(len(row) == 6, "six numbers a case")
    a, b = float(row[0]), float(row[1])
    w, n, m, k = (int(x) for x in row[2:])
    need(0.1 <= a <= 1000 and 0.1 <= b <= 1000, "a and b from 0.1 to 1000")
    need(0 <= w <= n <= 100000 and 0 <= m <= 100000 and 0 <= k <= 100000, "a count is out of range")
    total += m
need(total <= 200000, "the sum of m is at most 200000")

need(AT == len(DATA), "extra lines at the end")
