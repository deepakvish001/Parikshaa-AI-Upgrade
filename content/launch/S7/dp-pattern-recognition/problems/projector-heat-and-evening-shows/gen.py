# Args: seed, n, k, largest pay, optional mode (equal, rising, clusters, seesaw, zeros)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, hi = A[1], A[2], A[3]
mode = A[4] if len(A) > 4 else "any"
if mode == "equal":
    pay = [hi] * n
elif mode == "rising":
    pay = sorted(arr(n, 0, hi))
elif mode == "clusters":
    pay = [rng.randint(hi - 100, hi) if i % 7 < 3 else rng.randint(0, hi // 10) for i in range(n)]
elif mode == "seesaw":
    pay = [rng.randint(hi // 2, hi) if i % 2 else rng.randint(0, hi // 2) for i in range(n)]
elif mode == "zeros":
    pay = [rng.choice([0, 0, hi]) for _ in range(n)]
else:
    pay = arr(n, 0, hi)
print(n, k)
print(*pay)
