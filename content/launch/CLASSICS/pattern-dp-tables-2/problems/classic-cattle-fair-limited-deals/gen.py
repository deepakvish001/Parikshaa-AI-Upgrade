import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
top = 10**9
if kind == "small":
    price = arr(n, 0, 9)
elif kind == "two":
    price = [rng.choice([1, 5]) for _ in range(n)]
elif kind == "up":
    price = sorted(arr(n, 0, 50))
elif kind == "down":
    price = sorted(arr(n, 0, 50), reverse=True)
elif kind == "same":
    price = [rng.randint(0, 9)] * n
elif kind == "zigzag":
    price = [rng.randint(0, top // 100) if i % 2 == 0 else top - rng.randint(0, top // 100) for i in range(n)]
elif kind == "swing":
    price = [rng.choice([0, top]) for _ in range(n)]
elif kind == "trend":
    price = [max(0, i // 3 + rng.randint(0, 6)) for i in range(n)]
else:
    price = arr(n, 0, top)
print(n, k)
print(*price)
