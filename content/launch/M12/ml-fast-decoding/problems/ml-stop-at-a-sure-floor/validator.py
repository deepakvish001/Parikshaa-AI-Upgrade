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
a = b = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5, "L, n, d, V and line")
    L, n, d, V = (int(x) for x in row[:4])
    need(1 <= L <= 50 and 1 <= n <= 2000 and 1 <= d <= 32 and 1 <= V <= 3000, "sizes in range")
    need(0.05 <= float(row[4]) <= 0.99, "line from 0.05 to 0.99")
    a += L * n * d
    b += d * V
    for i in range(L * n + d):
        row = line().split()
        need(len(row) == (d if i < L * n else V) and all(-100 <= float(x) <= 100 for x in row), "numbers from -100 to 100")
need(a <= 100000 and b <= 90000, "sums in range")

need(AT == len(DATA), "extra lines at the end")
