# Args: seed, n, largest rest, optional mode (norest, longrest, trap, exact, equal)
import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, hi = A[1], A[2]
mode = A[3] if len(A) > 3 else "any"
if mode == "norest":
    runs, rest = arr(n, 9000, 10**4), [0] * n
elif mode == "longrest":
    runs, rest = arr(n, 0, 10**4), arr(n, n // 2, 10**5)
elif mode == "trap":
    # a big ball whose rest covers two medium ones
    runs = [(6000, 9000, 6000)[i % 3] + rng.randint(0, 99) for i in range(n)]
    rest = [(0, 1, 0)[i % 3] for i in range(n)]
elif mode == "exact":
    runs, rest = arr(n, 1, 10**4), [rng.choice([hi, hi + 1]) for _ in range(n)]
elif mode == "equal":
    runs, rest = [10**4] * n, [hi] * n
else:
    runs, rest = arr(n, 0, 20 if n < 100 else 10**4), arr(n, 0, hi)
print(n)
print(*runs)
print(*rest)
