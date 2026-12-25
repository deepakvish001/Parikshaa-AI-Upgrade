import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed, then the sizes read below; or seed and a mode word:
#   allsame: every stall equal, every walk is best
#   bait: a rich start that leads away from the rich block
#   board: a checkerboard of ties with one large stall
#   thin: two rows only
#   edgepath: one best walk down the left and along the bottom
if isinstance(A[1], str):
    mode = A[1]
    n = m = 300
    if mode == "allsame":
        g = [[rng.randint(1, 9)] * m] * n
    elif mode == "bait":
        g = [[rng.randint(0, 2) for _ in range(m)] for _ in range(n)]
        g[0] = [3] * (m // 2) + [0] * (m - m // 2)
        for i in range(n // 2, n):
            g[i][: m // 2] = [rng.randint(7, 9) for _ in range(m // 2)]
    elif mode == "board":
        g = [[(i + j) % 2 for j in range(m)] for i in range(n)]
        g[rng.randrange(1, n)][rng.randrange(1, m)] = 9
    elif mode == "thin":
        n = 2
        g = [[rng.randint(0, 1) for _ in range(m)] for _ in range(n)]
    else:
        g = [[9 if i == n - 1 or j == 0 else rng.randint(0, 1) for j in range(m)] for i in range(n)]
    print(n, m)
    for row in g:
        print(*row)
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, hi = A[1], A[2], A[3]
print(n, m)
for i in range(n):
    print(*arr(m, 0, hi))
