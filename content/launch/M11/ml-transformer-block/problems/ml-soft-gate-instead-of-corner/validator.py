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
cells = weights = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 5 and row[2] in ("gelu", "gelu_tanh", "swiglu"), "n d kind multiple size")
    n, d, m, size = int(row[0]), int(row[1]), int(row[3]), int(row[4])
    need(1 <= n <= 2000 and 1 <= d <= 100 and 1 <= m <= 256, "n, d or multiple out of range")
    h = 4 * d
    if row[2] == "swiglu":
        h = 8 * d // 3
        while h % m:
            h += 1
    need(size == d * h * (3 if row[2] == "swiglu" else 2) and size <= 80000, "size does not fit the matrices")
    cells += n * d
    weights += size
    for _ in range(n):
        v = line().split()
        need(len(v) == d and all(-300 <= float(q) <= 300 for q in v), "d numbers from -300 to 300")
    v = line().split()
    need(len(v) == size and all(-5 <= float(q) <= 5 for q in v), "size weights from -5 to 5")
need(cells <= 60000 and weights <= 200000, "the sums over all cases")

need(AT == len(DATA), "extra lines at the end")
