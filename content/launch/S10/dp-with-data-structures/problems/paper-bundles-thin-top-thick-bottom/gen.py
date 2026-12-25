import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "tiny":
    t = arr(n, 1, 4)
elif kind == "equal":
    t = [7] * n
elif kind == "up":
    t = sorted(arr(n, 1, 30))
elif kind == "down":
    t = sorted(arr(n, 1, 30), reverse=True)
elif kind == "saw":
    t = [i % 4 + 1 for i in range(n)]
elif kind == "walk":
    t, x = [], 50
    for i in range(n):
        x = max(1, x + rng.choice((-1, 0, 1, 1)))
        t.append(x)
elif kind == "frame":
    t = [1] + arr(max(0, n - 2), 2, 8) + ([9] if n > 1 else [])
elif kind == "bigup":
    t = [i + 1 for i in range(n)]
elif kind == "bigframe":
    t = [1] + sorted(arr(max(0, n - 2), 2, 10**9 - 1)) + ([10**9] if n > 1 else [])
elif kind == "pairs":
    t = []
    for i in range(n // 2 + 1):
        v = rng.randint(1, 5)
        t += [v, v + rng.randint(0, 5)]
    t = t[:n]
else:
    t = arr(n, 1, 10**9)
print(n)
print(*t)
