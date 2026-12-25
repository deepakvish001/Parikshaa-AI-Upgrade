import sys


def no(why):
    print(why)
    sys.exit(1)


n, m = map(int, open(sys.argv[1]).read().split())
try:
    out = [int(t) for t in open(sys.argv[3]).read().split()]
except ValueError:
    no("the output has something that is not an integer")
if len(out) != n * m + 1:
    no(f"expected {n * m + 1} integers, got {len(out)}")
k, tray = out[0], out[1:]
best = 0 if n == 1 or m == 1 else n * m // 4 - (n * m % 8 == 4)
if not 0 <= k <= n * m // 4:
    no(f"{k} pieces cannot be right")
spots = [[] for _ in range(k + 1)]
for at, v in enumerate(tray):
    if not 0 <= v <= k:
        no(f"the tray has the number {v}, but the pieces are 1 to {k}")
    if v:
        spots[v].append(divmod(at, m))
for v in range(1, k + 1):
    s = spots[v]
    if len(s) != 4:
        no(f"piece {v} covers {len(s)} squares")
    top, left = min(a for a, _ in s), min(b for _, b in s)
    t = [(a - top, b - left) for a, b in s]
    if max(a for a, _ in t) == 1:
        t = [(b, a) for a, b in t]
    # now an L has 3 rows and 2 columns: one full column and one square beside an end
    sides = [[a for a, b in t if b == side] for side in (0, 1)]
    sides.sort(key=len)
    if max(b for _, b in t) != 1 or sorted(sides[1]) != [0, 1, 2] or sides[0][0] == 1:
        no(f"piece {v} is not an L")
if k > best:
    no(f"the tray has {k} pieces, more than the proven largest {best}: the reference is wrong")
if k < best:
    no(f"the tray has {k} pieces, but {best} fit")
