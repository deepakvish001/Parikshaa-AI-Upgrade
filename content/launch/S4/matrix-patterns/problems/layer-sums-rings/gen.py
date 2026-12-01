# Args: seed n m maxv mode. Prints one test: "n m", then the n rows of yields.
# Size note: the statement allows n * m up to 2 * 10^5 and yields up to 10^9, but 2 * 10^5 numbers of
# 11 bytes would pass the 900 KB test cap. So the tests with n * m near 2 * 10^5 use maxv = 9 or 99
# (2 or 3 bytes per number), and the tests with yields near 10^9 use at most 5 * 10^4 cells.
# Modes:
#   random - every yield uniform in 0..maxv
#   max    - every yield is maxv (ring totals as large as possible: 64-bit needed when maxv = 10^9)
#   zero   - every yield is 0
#   ring   - every tree of ring k yields k (capped at maxv), so each total is easy to check
#   edge   - the border trees yield maxv, the rest 0..maxv // 10
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def cell(i, j):
    k = min(i, j, n - 1 - i, m - 1 - j)
    if mode == "max":
        return maxv
    if mode == "zero":
        return 0
    if mode == "ring":
        return min(k + 1, maxv)
    if mode == "edge":
        return maxv if k == 0 else rng.randint(0, maxv // 10)
    return rng.randint(0, maxv)


print(n, m)
print("\n".join(" ".join(str(cell(i, j)) for j in range(m)) for i in range(n)))
