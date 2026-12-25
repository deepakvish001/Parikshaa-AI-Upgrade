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


R, C, L = ints(3, 1)
need(R <= 60 and C <= 60 and L <= 5 and R * C >= 2, "size out of range")
ar, ac, br, bc = ints(4, 1, 60)
ur, uc, vr, vc = ints(4, 1, 60)
g = [line() for _ in range(R)]
for row in g:
    need(len(row) == C and set(row) <= {".", "#"}, "bad grid row")
for r, c in ((ar, ac), (br, bc), (ur, uc), (vr, vc)):
    need(r <= R and c <= C and g[r - 1][c - 1] == ".", "a cell is not free")
need((ar, ac) != (br, bc) and abs(ar - br) + abs(ac - bc) <= L, "bad start")
need((ur, uc) != (vr, vc), "flags are the same cell")

need(AT == len(DATA), "extra lines at the end")
