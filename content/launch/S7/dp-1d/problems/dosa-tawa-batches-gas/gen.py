import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, c, high = A[1], A[2], A[3], A[4]
# Args: seed n k c high [mode]
# mode 0: random times; 1: pairs of slow orders that full batches split
# mode 2: times rise along the line; 3: times fall in a saw shape
# mode 4: rare very slow orders among quick ones
mode = A[5] if len(A) > 5 else 0
print(n, k, c)
if mode == 1:
    t = [high if i % (k + 1) in (0, 1) else rng.randint(1, 5) for i in range(n)]
elif mode == 2:
    t = sorted(arr(n, 1, high))
elif mode == 3:
    t = [high - (i % 37) * (high // 40) for i in range(n)]
elif mode == 4:
    t = [high if rng.randrange(30) == 0 else rng.randint(1, 10) for _ in range(n)]
else:
    t = arr(n, 1, high)
print(*t)
