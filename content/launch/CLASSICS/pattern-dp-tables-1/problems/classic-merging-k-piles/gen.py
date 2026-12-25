import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, kind = A[1], A[2], A[3]
if kind == "equal":
    v = rng.randint(1, 9)
    row = [v] * n
elif kind == "heavy":
    row = [10**7] * n
elif kind == "big":
    row = arr(n, 9000000, 10**7)
elif kind == "tiny":
    row = arr(n, 1, 3)
elif kind == "up":
    row = sorted(arr(n, 1, 10**7))
elif kind == "down":
    row = sorted(arr(n, 1, 10**7), reverse=True)
elif kind == "zigzag":
    row = [10**7 if i % 2 else 1 for i in range(n)]
elif kind == "valley":
    row = [abs(2 * i - n) * 1000 + 1 for i in range(n)]
elif kind == "small":
    row = arr(n, 1, 20)
else:
    row = arr(n, 1, 10**7)
print(n, k)
print(*row)
