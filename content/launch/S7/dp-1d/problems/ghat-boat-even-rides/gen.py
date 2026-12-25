import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, k, high = A[1], A[2], A[3]
# Args: seed n k high [mode]
# mode 0: random fees
# mode 1: only every k-th ghat is cheap, so the longest ride is needed
# mode 2: the same, with an odd number of long rides, so one more stop is needed
# mode 3: cheap and costly ghats take turns
# mode 4: every fee is high
mode = A[4] if len(A) > 4 else 0
print(n, k)
if mode in (1, 2):
    fee = [rng.randint(1, 9) if i % k == 0 else rng.randint(high // 2, high) for i in range(1, n + 1)]
elif mode == 3:
    fee = [rng.randint(1, 9) if i % 2 else rng.randint(high // 2, high) for i in range(1, n + 1)]
elif mode == 4:
    fee = [high] * n
else:
    fee = arr(n, 1, high)
print(*fee)
