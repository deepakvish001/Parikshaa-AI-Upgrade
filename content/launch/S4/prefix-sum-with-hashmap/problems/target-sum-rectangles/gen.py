# Args: seed n m vmode kmode. Prints one test: "n m k", then n lines of m profits.
# Size note: the stated limits are n <= 30, m <= 5000 and |a| <= 10^5, but 1.5 * 10^5 cells of
# 7 characters ("-100000 ") are about 1 MB, over the 900 KB input cap. So the tests with all
# 1.5 * 10^5 cells use 1-digit profits (vmode digit, small, pos, bin, zero), and the tests with
# 6-digit profits (vmode big, max, min) stop at 6 * 10^4 cells.
# vmode (the profits):
#   digit - random in -9..9
#   small - random in -2..2 (many equal totals, so many matches)
#   pos   - random in 0..9
#   bin   - random in 0..1
#   zero  - every profit is 0 (every block has total 0)
#   big   - random in -10^5..10^5
#   max   - every profit is 10^5 (running totals pass 2^31 - 1 when there are enough cells)
#   min   - every profit is -10^5
# kmode (the target k):
#   zero  - k = 0
#   hit   - k is the total of a random block, so at least 1 block matches
#   first - k is the total of a random block that starts at column 1
#   full  - k is the total of the whole map
#   rand  - k random in -20..20
#   far   - k = 1.5 * 10^10, more than any block can reach here
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
kmode = args[4] if len(args) > 4 else "hit"
rng = random.Random(seed)
V = 10**5

if vmode == "digit":
    cell = lambda: rng.randint(-9, 9)
elif vmode == "small":
    cell = lambda: rng.randint(-2, 2)
elif vmode == "pos":
    cell = lambda: rng.randint(0, 9)
elif vmode == "bin":
    cell = lambda: rng.randint(0, 1)
elif vmode == "zero":
    cell = lambda: 0
elif vmode == "big":
    cell = lambda: rng.randint(-V, V)
elif vmode == "max":
    cell = lambda: V
elif vmode == "min":
    cell = lambda: -V
else:
    raise SystemExit("unknown vmode " + vmode)
g = [[cell() for _ in range(m)] for _ in range(n)]


def block(r1, r2, c1, c2):
    return sum(sum(g[r][c1:c2 + 1]) for r in range(r1, r2 + 1))


if kmode == "zero":
    k = 0
elif kmode in ("hit", "first"):
    r1 = rng.randint(0, n - 1)
    r2 = rng.randint(r1, n - 1)
    c1 = 0 if kmode == "first" else rng.randint(0, m - 1)
    c2 = rng.randint(c1, m - 1)
    k = block(r1, r2, c1, c2)
elif kmode == "full":
    k = block(0, n - 1, 0, m - 1)
elif kmode == "rand":
    k = rng.randint(-20, 20)
elif kmode == "far":
    k = 15 * 10**9
else:
    raise SystemExit("unknown kmode " + kmode)

out = [f"{n} {m} {k}"] + [" ".join(map(str, row)) for row in g]
sys.stdout.write("\n".join(out) + "\n")
