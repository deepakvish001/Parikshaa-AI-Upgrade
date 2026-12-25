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


head = ints(5, 1, 10**5)
r, m, c, p, q = head
need(p <= 20000 and q <= 20000, "p and q are at most 20000")
def table(count, rows, cols):
    cells = {}
    for _ in range(count):
        x, y, v = ints(3, -10**5, 10**5)
        need(1 <= x <= rows and 1 <= y <= cols, "cell outside the table")
        need(v != 0 and -1000 <= v <= 1000, "bad value")
        need((x, y) not in cells, "a cell twice")
        cells[x, y] = v
    return cells
a = table(p, r, m)
b = table(q, m, c)
by_row = {}
for k, j in b:
    by_row.setdefault(k, []).append(j)
pairs = sum(len(by_row.get(k, ())) for i, k in a)
need(pairs <= 10**6, "too many matching pairs")
reached = set()
for i, k in a:
    for j in by_row.get(k, ()):
        reached.add((i, j))
    need(len(reached) <= 40000, "too many cells of C are reached")

need(AT == len(DATA), "extra lines at the end")
