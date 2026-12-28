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
cells = total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n, dim, m and gap")
    n, dim, m, gap = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(2 <= n <= 2000 and 1 <= dim <= 16 and 1 <= m <= 40000 and 0.5 <= gap <= 50, "a number is out of range")
    cells += n * dim
    total += m
    for _ in range(n):
        row = line().split()
        need(len(row) == dim and all(-100 <= float(x) <= 100 for x in row), "dim coordinates")
    for _ in range(m):
        i, j, same = ints(3, 0, 1999)
        need(i < n and j < n and i != j and same <= 1, "a pair is out of range")
need(cells <= 20000 and total <= 40000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
