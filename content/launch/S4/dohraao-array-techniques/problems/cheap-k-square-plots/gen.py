# Args: seed n m k smode vmode. Prints one test: "n m k S", then n lines of m rents.
# Size note: the stated limits are n, m <= 600 and rents up to 10^9, but 600 * 600 rents of 10
# digits would be about 4 MB, far over the 900 KB input cap. So the tests with large grids use
# 1-digit rents (vmode digit/small/zero, about 720 KB at 600 x 600), and the tests with rents near
# 10^9 stop at about 250 x 250 cells (about 690 KB).
# k: a number (capped at min(n, m)), or half = min(n, m) // 2, or full = min(n, m)
# vmode (the rents):
#   digit - random in 0..9
#   small - random in 0..2 (many squares share a total: ties with S)
#   zero  - every rent 0
#   big   - random in 0..10^9
#   max   - every rent 10^9 (the largest totals)
#   hi    - random in 9 * 10^8 .. 10^9 (totals pass 2^31 - 1 even for k = 2)
#   border - random in 5..9, but 0..1 in the last row and the last column (the squares that
#           fit mostly touch the bottom or right edge)
# smode (the budget S, from the totals of all k x k squares):
#   all  - S = 10^18 (every square fits)
#   max  - S = the largest total (every square fits, exactly)
#   min  - S = the smallest total (only the cheapest squares fit)
#   below - S = the smallest total - 1, or 0 if that is negative (no square fits unless a total is 0)
#   pick - S = the total of a random square (at least 1 square sits exactly on S)
#   mid  - S = the median total
#   zero - S = 0
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, kraw, smode, vmode = int(args[0]), int(args[1]), int(args[2]), args[3], args[4], args[5]
rng = random.Random(seed)
V = 10**9
if kraw == "half":
    k = max(1, min(n, m) // 2)
elif kraw == "full":
    k = min(n, m)
else:
    k = min(int(kraw), n, m)

if vmode == "digit":
    a = [[rng.randint(0, 9) for _ in range(m)] for _ in range(n)]
elif vmode == "small":
    a = [[rng.randint(0, 2) for _ in range(m)] for _ in range(n)]
elif vmode == "zero":
    a = [[0] * m for _ in range(n)]
elif vmode == "big":
    a = [[rng.randint(0, V) for _ in range(m)] for _ in range(n)]
elif vmode == "max":
    a = [[V] * m for _ in range(n)]
elif vmode == "hi":
    a = [[rng.randint(9 * 10**8, V) for _ in range(m)] for _ in range(n)]
elif vmode == "border":
    a = [[rng.randint(0, 1) if i == n - 1 or j == m - 1 else rng.randint(5, 9) for j in range(m)]
         for i in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)

P = [[0] * (m + 1) for _ in range(n + 1)]
for i in range(n):
    run = 0
    for j in range(m):
        run += a[i][j]
        P[i + 1][j + 1] = P[i][j + 1] + run
totals = []
for r in range(n - k + 1):
    for c in range(m - k + 1):
        totals.append(P[r + k][c + k] - P[r][c + k] - P[r + k][c] + P[r][c])

if smode == "all":
    S = 10**18
elif smode == "max":
    S = max(totals)
elif smode == "min":
    S = min(totals)
elif smode == "below":
    S = max(0, min(totals) - 1)
elif smode == "pick":
    S = rng.choice(totals)
elif smode == "mid":
    S = sorted(totals)[len(totals) // 2]
elif smode == "zero":
    S = 0
else:
    raise SystemExit("unknown smode " + smode)

lines = [f"{n} {m} {k} {S}"] + [" ".join(map(str, row)) for row in a]
sys.stdout.write("\n".join(lines) + "\n")
