import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, big = A[1], A[2], A[3]
# args: seed n m big. big: 0 small k and cards, 1 large k, 2 k a multiple of the outer ring length,
# 3 one less than such a multiple, 4 large k with all cards different.
k = rng.randint(10**8, 10**9) if big else rng.randint(0, 30)
if big in (2, 3):
    outer = 2 * (n + m) - 4
    k = outer * rng.randint(10**5, 10**9 // outer) - (big == 3)
print(n, m, k)
if big == 4:
    cards = rng.sample(range(1, 10**6 + 1), n * m)
    for r in range(n):
        print(*cards[r * m:(r + 1) * m])
    sys.exit()
for _ in range(n):
    print(*arr(m, 1, 10**6 if big else 99))
