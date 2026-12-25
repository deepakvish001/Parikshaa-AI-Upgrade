import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


# Args: seed n g top pct kind. kind: up, ok, any, block, over, under, flat, tight.

def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, g, top, pct, kind = A[1], A[2], A[3], A[4], A[5]
if kind == "block":  # the last two fixed posts are too close: impossible
    a = [i * g for i in range(n)]
    f = [0] * n
    f[n - 2] = f[n - 1] = 1
    a[n - 1] = a[n - 2] + g - 1
    print(n, g)
    print(*a)
    print(*f)
elif kind == "over":  # free posts rise far above the next fixed post
    a = [i * g for i in range(n)]
    f = [0] * n
    k = n // 2
    for i in range(k):
        a[i] += 10**6 * g
    f[k] = f[n - 1] = 1
    print(n, g)
    print(*a)
    print(*f)
elif kind == "under":  # free posts rise nicely but lie below the last fixed post
    a = [i * g for i in range(n)]
    f = [0] * n
    k = n // 2
    f[k] = 1
    a[k] = 10**6 * g + k * g
    for i in range(k + 1, n, 2):
        a[i] += 10**6 * g
    print(n, g)
    print(*a)
    print(*f)
elif kind == "flat":  # equal heights: each post kept needs its own step
    f = [0] * n
    f[0] = 1
    print(n, g)
    print(*[top] * n)
    print(*f)
elif kind == "tight":  # fixed posts exactly g apart per place, noise between
    f = [1 if i % 50 == 0 else 0 for i in range(n)]
    a = [i * g if f[i] or rng.randrange(3) == 0 else max(0, i * g + rng.choice([-1, 1])) for i in range(n)]
    print(n, g)
    print(*a)
    print(*f)
else:
    f = [1 if rng.randrange(100) < pct else 0 for _ in range(n)]
    a = arr(n, 0, top)
    if kind == "up":
        a, f = [i * g for i in range(n)], [0] * n
    elif kind == "ok":
        a = [i * g + rng.randint(0, 3) if f[i] == 0 else i * g + 3 * i // n for i in range(n)]
    print(n, g)
    print(*a)
    print(*f)
