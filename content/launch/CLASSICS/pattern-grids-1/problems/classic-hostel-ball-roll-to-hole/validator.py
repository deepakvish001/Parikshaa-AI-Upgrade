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


h, w = ints(2, 1, 100)
grid = []
for i in range(h):
    row = line()
    need(len(row) == w and set(row) <= {".", "#"}, "each row needs w characters, each . or #")
    grid.append(row)
sr, sc, tr, tc = ints(4, 0, 99)
need(sr < h and tr < h and sc < w and tc < w, "a cell is outside the grid")
need(grid[sr][sc] == "." and grid[tr][tc] == ".", "start and hole must be free floor")

need(AT == len(DATA), "extra lines at the end")
