import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "random":
    row = arr(n, 1, 20)
elif kind == "wide":
    row = arr(n, 1, 10**6)
elif kind == "equal":
    row = [rng.randint(1, 10**6)] * n
elif kind == "two":
    row = [rng.choice([3, 9]) for _ in range(n)]
elif kind == "up":
    row = sorted(arr(n, 1, 10**6))
elif kind == "down":
    row = sorted(arr(n, 1, 10**6), reverse=True)
elif kind == "islands":
    row, high = [], 10**6
    block = 1
    while len(row) < n:
        row += [high - rng.randint(0, 3)] * block + [1]
        high -= rng.randint(1, 2000)
        block += 1
    row = row[:n]
elif kind == "valley":
    row = [10**6 - min(i, n - 1 - i) for i in range(n)]
elif kind == "comb":
    row = [10**6 - rng.randint(0, 5) if i % 2 == 0 else rng.randint(1, 5) for i in range(n)]
else:
    row = [500000 + i // 2 if i % 2 == 0 else 1000000 - i for i in range(n)]
print(n)
print(*row)
