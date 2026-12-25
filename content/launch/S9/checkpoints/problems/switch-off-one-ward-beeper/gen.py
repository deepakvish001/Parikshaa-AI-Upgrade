import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
def primes_from(lo, hi):
    return [p for p in range(lo, hi) if all(p % d for d in range(2, int(p ** 0.5) + 1))]
if kind == "tiny":
    a = arr(n, 1, 20)
elif kind == "powers":
    a = [rng.choice([1, 2, 4, 8, 16, 3, 9, 27, 6, 12, 18, 36, 72]) for _ in range(n)]
elif kind == "equal":
    a = [rng.randint(1, 10**6)] * n
elif kind == "pairs":
    base = arr(n // 2, 1, 50)
    a = (base + base + [rng.randint(1, 50)] * n)[:n]
    rng.shuffle(a)
elif kind == "large":
    a = arr(n, 1, 10**6)
elif kind == "shared":
    a = arr(n, 1, 200)
elif kind == "bigpowers":
    a = arr(n, 1, 100)
    a[rng.randrange(n)] = 2**19
    a[rng.randrange(n)] = 3**12
else:
    a = [720720] * (n - 1) + [rng.choice(primes_from(999000, 1000000))]
    rng.shuffle(a)
print(n)
print(*a)
