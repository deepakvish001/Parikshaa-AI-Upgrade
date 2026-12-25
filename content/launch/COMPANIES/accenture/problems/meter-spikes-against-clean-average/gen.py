import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    k = rng.randint(0, 4)
    use = arr(n, 0, 12)
elif kind == "flat":
    k = 0
    use = [rng.choice([7, 7, 7, 8]) for _ in range(n)]
elif kind == "edge":
    base, k = rng.randint(3, 9), rng.randint(0, 3)
    use = [base] + [base + k + rng.choice([0, 0, 1]) for _ in range(n - 1)]
elif kind == "rise":
    k = rng.randint(1, 5)
    use = sorted(arr(n, 0, 40))
elif kind == "big":
    k = rng.randint(0, 10**6)
    use = [rng.randint(9 * 10**8, 10**9) for _ in range(n)]
else:
    k = rng.randint(0, 10**6)
    use = arr(n, 0, 10**9)
print(n, k)
print(*use)
