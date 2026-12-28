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
photos = weights = 0


def table(count, size, top):
    for _ in range(count):
        row = line().split()
        need(len(row) == size and all(-top <= float(v) <= top for v in row), "a row has a wrong length or a number out of range")


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n, d, h, rho and lam")
    n, d, h = int(head[0]), int(head[1]), int(head[2])
    need(1 <= n <= 5000 and 1 <= d <= 12 and 1 <= h <= 40, "a size is out of range")
    need(0.01 <= float(head[3]) <= 0.99 and 0 <= float(head[4]) <= 10, "rho or lam is out of range")
    photos += n * d
    weights += d * h
    table(n, d, 5)
    table(d, h, 5)
    table(1, h, 200)
    table(h, d, 5)
    table(1, d, 5)
need(photos <= 50000 and weights <= 5000, "too many numbers in all")

need(AT == len(DATA), "extra lines at the end")
