import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, step, top, kind = A[1], A[2], A[3], A[4]
a = arr(n, -top, top)
if kind == "still":
    a = [rng.randint(-1, 1) for _ in range(n)]
elif kind == "between":
    a = [(i + 1) % 2 * step + rng.choice([-1, 1]) * step for i in range(n)]
    a = [x + rng.choice([-1, 0, 1]) for x in a]
elif kind == "off":
    a = [i % 2 * step for i in range(n)]
elif kind == "far":
    a = [top if i % 2 else -top for i in range(n)]
elif kind == "same":
    a = [top] * n
elif kind == "walk":
    x = 0
    for i in range(n):
        x += rng.choice([-step, step])
        a[i] = max(-top, min(top, x + rng.randint(-1, 1)))
elif kind == "slow":
    a = [i * max(1, step - 1) for i in range(n)]
    a = [min(top, x) for x in a]
elif kind == "thinlow":
    a = [(i + 1) % 2 * step - 1 if i < n * 3 // 4 else (top if i % 2 else -top) for i in range(n)]
elif kind == "thinhigh":
    a = [(i + 1) % 2 * step + 1 if i < n // 2 else (top if i % 2 else -top) for i in range(n)]
elif kind == "blocks":
    size = max(1, n // 6)
    a = [rng.randint(0, top) * (1 if i // size % 2 else -1) for i in range(n)]
print(n, step)
print(*a)
