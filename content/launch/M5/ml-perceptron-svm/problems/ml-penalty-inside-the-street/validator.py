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
total = pairs = 0


def quarters(row, top):
    need(all(abs(float(v)) <= top and float(v) * 4 == int(float(v) * 4) for v in row), "a number is a multiple of 0.25 in its range")


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n d m lam corner")
    n, d, m = int(head[0]), int(head[1]), int(head[2])
    need(1 <= n <= 4000 and 1 <= d <= 30 and 1 <= m <= 900, "n, d and m are in range")
    need(0 <= float(head[3]) <= 10 and 0 <= float(head[4]) <= 1, "lam and corner are in range")
    total += n * d
    pairs += n * m
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1 and float(row[d]) in (1, -1), "d numbers and a label")
        quarters(row[:d], 100)
    for _ in range(m):
        row = line().split()
        need(len(row) == d + 1, "a bias and d weights")
        quarters(row, 10)
need(total <= 100000 and pairs <= 3600000, "the sums are in range")

need(AT == len(DATA), "extra lines at the end")
