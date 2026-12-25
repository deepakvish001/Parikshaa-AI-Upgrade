import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
top = 10**6
if kind == "random":
    values = arr(3 * n, 0, 20)
elif kind == "large":
    values = arr(3 * n, 0, top)
elif kind == "equal":
    values = [rng.randint(0, top)] * (3 * n)
elif kind == "up":
    values = sorted(arr(3 * n, 0, top))
elif kind == "down":
    values = sorted(arr(3 * n, 0, top), reverse=True)
elif kind == "two":
    values = [rng.choice([0, 9]) for _ in range(3 * n)]
elif kind == "blocks":
    values = arr(n, 0, 5) + arr(n, 0, top) + arr(n, top - 5, top)
elif kind == "richfirst":
    values = arr(n, top - 100, top) + arr(2 * n, 0, 100)
elif kind == "poorfirst":
    values = arr(2 * n, 0, 100) + arr(n, top - 100, top)
elif kind == "maxdown":
    values = [top] * (2 * n) + [0] * n
elif kind == "maxup":
    values = [0] * n + [top] * (2 * n)
elif kind == "lopsided":
    k = n + rng.randint(0, n)
    values = arr(k, 0, 30) + arr(3 * n - k, 70, 100)
print(n)
print(*values)
