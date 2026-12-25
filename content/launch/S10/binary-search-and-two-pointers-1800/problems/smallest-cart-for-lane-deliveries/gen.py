import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind, tmode = A[1], A[2], A[3]
small = n <= 50
W = 6 if small else 10**4
P = 20 if small else 10**6
if kind == "random":
    w, p = arr(n, 1, W), arr(n, 1, P)
elif kind == "equal":
    w, p = [rng.randint(1, W)] * n, [rng.randint(1, P)] * n
elif kind == "up":
    w, p = arr(n, 1, W), sorted(arr(n, 1, P))
elif kind == "down":
    w, p = arr(n, 1, W), sorted(arr(n, 1, P), reverse=True)
elif kind == "pairs":
    w = arr(n, W // 2, W)
    p = [P - rng.randint(0, 3) if i % 3 else rng.randint(1, 3) for i in range(n)]
elif kind == "spikes":
    w = arr(n, 1, W)
    p = [P if rng.random() < 0.1 else rng.randint(1, 4) for _ in range(n)]
else:
    w = [W] * n
    p = [P] * n
far = 2 * max(p)
everyone = sum(2 * x for x in p)
if tmode == "tight":
    T = far + rng.randint(0, far)
elif tmode == "few":
    T = far * rng.randint(2, 4)
elif tmode == "loose":
    T = everyone + rng.randint(0, far)
elif tmode == "never":
    T = far - 1
else:
    T = rng.randint(far, max(far, everyone))
print(n, min(T, 10**11))
for a, b in zip(w, p):
    print(a, b)
