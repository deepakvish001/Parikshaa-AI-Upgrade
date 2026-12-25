import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n mode. mode: wide, small, all (d = n, k tiny), exact (many scores equal k),
# window (very small d), topbit (k and codes use the highest bit).
def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, mode = A[1], A[2]
if mode == "wide":
    top = 131071
    d = rng.randint(1, n)
    k = rng.randint(0, top)
elif mode == "all":
    top = 131071
    d = n
    k = rng.choice([0, 1])
elif mode == "exact":
    k = rng.randint(1, 131071)
    x = rng.randint(0, 131071)
    d = rng.randint(n // 2, n)
    print(n, d, k)
    print(*[rng.choice([x, x ^ k]) for _ in range(n)])
    sys.exit()
elif mode == "window":
    top = 131071
    d = rng.randint(1, 4)
    k = rng.choice([1, 2])
elif mode == "topbit":
    top = 131071
    d = rng.randint(n // 2, n)
    k = 65536
else:
    top = rng.choice([3, 7, 15])
    d = rng.randint(1, n)
    k = rng.randint(0, top)
print(n, d, k)
print(*arr(n, 0, top))
