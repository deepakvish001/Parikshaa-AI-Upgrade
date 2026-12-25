import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
if kind == "tiny":
    ch, top, v = arr(n, -3, 3), 6, 3
elif kind == "zero":
    ch, top, v = [0] * n, 5, 0
elif kind == "wave":
    ch, top, v = [10000 if i % 2 == 0 else -10000 for i in range(n)], 12000, 10000
elif kind == "up":
    ch, top, v = [10000] * n, 10000 * n, 10000
elif kind == "late":
    ch, top, v = [-1] * (n // 2) + [2] * (n - n // 2), n // 2, 2
elif kind == "neg":
    ch, top, v = arr(n, -10000, 100), 3000, 10000
else:
    ch, top, v = arr(n, -10000, 10000), 300000, 10000
print(n, q)
print(*ch)
for k in range(q):
    if k < q - 1 and rng.random() < (0.3 if kind not in ("zero", "wave", "late") else 0.02):
        x = 0 if kind == "zero" else rng.choice([-v, v, rng.randint(-v, v)])
        print(1, rng.randint(1, n), x)
        continue
    l = rng.randint(1, max(1, n // 20)) if kind in ("zero", "wave", "late") else rng.randint(1, n)
    if kind == "zero":
        c = rng.choice([1, 10**9])
    elif kind == "wave":
        c = rng.choice([10000, 10001, 20001])
    elif kind == "up":
        c = rng.choice([10000 * rng.randint(1, n), 10000 * (n - l + 1), 10000 * (n - l + 1) + 1])
    else:
        c = rng.randint(1, max(1, top))
    print(2, l, min(c, 10**9))
