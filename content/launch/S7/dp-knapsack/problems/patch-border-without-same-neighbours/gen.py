"""Args: seed n L lo hi  (n random lengths in lo..hi)
  or: seed mode n L, where mode is
      equal  every kind has the same small length
      few    100 kinds that share only a handful of lengths
      deep   lengths 1 and 2 only, so a recursion goes L deep
      filler one kind of length 1, all others long
"""
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    mode, n, L = A[1], A[2], A[3]
    if mode == "equal":
        sizes = [rng.choice([1, 2, 4, 5])] * n
    elif mode == "few":
        pool = rng.sample(range(1, 13), 3)
        sizes = [rng.choice(pool) for _ in range(n)]
    elif mode == "deep":
        sizes = [1, 2] + [rng.randint(1, 2) for _ in range(n - 2)]
    else:
        sizes = [1] + [rng.randint(L // 40, L // 20) for _ in range(n - 1)]
    rng.shuffle(sizes)
    print(n, L)
    print(*sizes)
    sys.exit()


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, L, lo, hi = A[1], A[2], A[3], A[4]
print(n, L)
print(*arr(n, lo, hi))
