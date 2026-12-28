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


t = ints(1, 1, 20)[0]
for _ in range(t):
    a = line().split()
    need(len(a) == 6, "p m B C sigma lr")
    p, m, B = int(a[0]), int(a[1]), int(a[2])
    need(1 <= p <= 40 and 0 <= m <= 1500 and 1 <= B <= 1000000, "a size is out of range")
    need(0.1 <= float(a[3]) <= 10 and 0.3 <= float(a[4]) <= 20 and 0 < float(a[5]) <= 10, "C, sigma or lr is out of range")
    for _ in range(2 + m):
        row = line().split()
        need(len(row) == p and all(abs(float(v)) <= 1000 for v in row), "p numbers")
    a = line().split()
    need(len(a) == 2 and 2 <= int(a[0]) <= 8 and 1e-7 <= float(a[1]) <= 0.01, "rows and delta")
    for _ in range(int(a[0])):
        r = line().split()
        need(len(r) == 5, "five numbers a row")
        n, b, s, e, v = int(r[0]), int(r[1]), float(r[2]), int(r[3]), float(r[4])
        need(1 <= b <= n <= 1000000 and 0.3 <= s <= 20 and 1 <= e <= 200 and 0.2 <= v <= 200, "a table entry is out of range")
        need(e * n % b == 0, "the number of steps is whole")

need(AT == len(DATA), "extra lines at the end")
