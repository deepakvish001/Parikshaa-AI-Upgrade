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
rows = sizes = 0


def table(r, c, top):
    for _ in range(r):
        row = [float(v) for v in line().split()]
        need(len(row) == c and all(-top <= v <= top for v in row), "%d numbers of at most %d" % (c, top))


for _ in range(t):
    n, d, m, k, p, q = ints(6, 1, 2000)
    need(max(d, m, k) <= 100, "d, m and k are at most 100")
    need(p in (1, m) and q in (1, k), "a bias has one number a column or one in all")
    rows += n * (d + k)
    sizes += m * (d + k)
    table(n, d, 5)
    for _ in range(n):
        ints(k, 0, 1)
    table(d, m, 5)
    table(1, p, 5)
    table(m, k, 300)
    table(1, q, 300)
need(rows <= 60000 and sizes <= 10000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
