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
total = offers = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "a case starts with n d m lam")
    n, d, m, lam = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= n <= 5000 and 1 <= d <= 500 and 1 <= m <= 50 and 0.01 <= lam <= 1000, "n, d, m or lam is out of range")
    total += n * d
    offers += m * d
    for _ in range(n):
        row = line().split()
        need(len(row) == d and all(-10 <= float(v) <= 10 for v in row), "d numbers from -10 to 10")
    row = line().split()
    need(len(row) == n and all(-100 <= float(v) <= 100 for v in row), "n numbers from -100 to 100")
    for _ in range(m):
        row = line().split()
        need(len(row) == d and all(-100 <= float(v) <= 100 for v in row), "d weights from -100 to 100")
need(total <= 100000 and offers <= 30000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
