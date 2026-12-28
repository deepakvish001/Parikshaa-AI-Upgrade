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
total = asked = 0
for _ in range(t):
    W, H, w, h, K = ints(5, 1, 1000)
    need(w >= 5 and h >= 5 and K <= 32, "tiles or grids")
    n, m = ints(2, 1, 20000)
    total += n
    asked += m
    row = [float(x) for x in line().split()]
    need(len(row) == 2 and 0 < row[0] <= 1 and 0 <= row[1] <= 1, "alpha and gamma")
    for _ in range(n):
        x, y, r, x2, y2 = ints(5, -10, 999)
        need(0 <= x < W and 0 <= y < H and r <= 10, "a bad log row")
        need((x2, y2) == (-1, -1) or (0 <= x2 < W and 0 <= y2 < H), "a bad next place")
    for _ in range(m):
        x, y = ints(2, 0, 999)
        need(x < W and y < H, "an asked place off the board")
need(total <= 20000 and asked <= 5000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
