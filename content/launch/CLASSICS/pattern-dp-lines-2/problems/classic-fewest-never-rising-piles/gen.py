import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
M = 10**9
if kind == "small":
    h = arr(n, 1, 6)
elif kind == "two":
    h = [rng.choice([3, 8]) for _ in range(n)]
elif kind == "same":
    h = [rng.randint(1, M)] * n
elif kind == "up":
    h = sorted(rng.sample(range(1, M + 1), n))
elif kind == "down":
    h = sorted(arr(n, 1, M), reverse=True)
elif kind == "steps":
    h = sorted(arr(n, 1, max(2, n // 3)))
elif kind == "zigzag":
    h = [(i // 2 + 1) * 10 + (0 if i % 2 else 5) for i in range(n)]
elif kind == "nearup":
    h = [i * 100 + rng.randint(1, 3000) for i in range(n)]
elif kind == "blocks":
    w = max(2, int(n**0.5))
    h = [(i // w) * w + (w - i % w) for i in range(n)]
else:
    h = arr(n, 1, M)
print(n)
print(*h)
