import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "small":
    a = arr(n, 0, 9)
elif kind == "binary":
    a = arr(n, 0, 1)
elif kind == "equal":
    a = [rng.randint(1, 9)] * n
elif kind == "pairs":
    a = [rng.randint(20, 30) if i % 4 < 2 else rng.randint(0, 3) for i in range(n)]
elif kind == "triples":
    a = [rng.randint(20, 30) if i % 5 < 3 else rng.randint(0, 3) for i in range(n)]
elif kind == "spikes":
    a = [rng.randint(50, 90) if i % 2 == 0 else rng.randint(0, 9) for i in range(n)]
elif kind == "zeros":
    a = [0] * n
elif kind == "max":
    a = [10**6] * n
elif kind == "big":
    a = arr(n, 10**6 - 1000, 10**6)
elif kind == "wave":
    a = [(i % 7) * 10**5 for i in range(n)]
else:
    a = arr(n, 0, 10**6)
print(n)
print(*a)
