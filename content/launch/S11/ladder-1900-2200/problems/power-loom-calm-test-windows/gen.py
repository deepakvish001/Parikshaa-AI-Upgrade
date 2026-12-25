import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, q, kind = A[1], A[2], A[3]
top = 1000
if kind == "same":
    v = [7] * n
    top = 9
elif kind == "two":
    v = [rng.choice([1, 2]) for _ in range(n)]
    top = 3
elif kind == "inc":
    v = [1 + i * 999 // n for i in range(n)]
elif kind == "spikes":
    v = [1000 if i % (n // 4 + 2) == 1 else rng.randint(1, 3) for i in range(n)]
elif kind == "tiny":
    v = arr(n, 1, 5)
    top = 5
else:
    v = arr(n, 1, 1000)
print(n, q)
print(*v)
for _ in range(q):
    if kind in ("same", "spikes") or (kind in ("inc", "full") and rng.random() < 0.9):
        l = rng.randint(1, min(n, 3))
        r = rng.randint(max(l, n - 2), n)
        x = rng.randint(min(8, top), top) if kind == "same" else rng.randint(max(1, top - 2), top)
        if kind == "spikes":
            x = rng.randint(3, 6)
        if kind == "full":
            x = rng.randint(990, 1000)
    else:
        l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
        x = rng.randint(1, top)
    print(l, r, x)
