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
cells, asked = 0, 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "h, w, slip, step, home, drain and q")
    h, w, q = int(row[0]), int(row[1]), int(row[6])
    need(1 <= h <= 24 and 1 <= w <= 24 and 0 <= float(row[2]) <= 1 and 1 <= q <= 3000, "sizes, slip and q in range")
    need(all(-100 <= int(x) <= 100 for x in row[3:6]), "points from -100 to 100")
    cells += h * w
    asked += q
    rows = [line().strip() for _ in range(h)]
    need(all(len(x) == w and set(x) <= set(".#HD") for x in rows), "w letters of the four kinds")
    for _ in range(q):
        r, c, a = ints(3, 0, 23)
        need(r < h and c < w and a < 4 and rows[r][c] != "#", "a question names an open cell and a move")
need(cells <= 1200 and asked <= 6000, "at most 1200 cells and 6000 questions")

need(AT == len(DATA), "extra lines at the end")
