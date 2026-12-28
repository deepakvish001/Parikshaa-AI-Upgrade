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
cells = squares = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3 and head[0].isdigit() and head[1].isdigit(), "n, d and lam")
    n, d, lam = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 10000 and 2 <= d <= 250 and 0.001 <= lam <= 10, "n, d or lam is out of range")
    cells += n * d
    squares += d * d
    for _ in range(n):
        row = line().split()
        need(len(row) == d and all(abs(float(x)) <= 100000 for x in row), "d values from -100000 to 100000")
need(cells <= 40000 and squares <= 62500, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
