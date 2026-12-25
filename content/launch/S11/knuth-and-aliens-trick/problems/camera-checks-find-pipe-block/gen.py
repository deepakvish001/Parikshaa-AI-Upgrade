import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, kind = A[1], A[2]
if kind == "flat":
    w = [rng.choice([1, 7, 1000000])] * n
elif kind == "tiny":
    w = arr(n, 0, 3)
elif kind == "zeros":
    w = [rng.choice([0, 0, 0, rng.randint(1, 100)]) for _ in range(n)]
elif kind == "geo":
    w = [min(10**6, 2 ** (i % 20)) for i in range(n)]
    if rng.random() < 0.5:
        w.reverse()
elif kind == "spikes":
    w = [rng.randint(900000, 10**6) if rng.random() < 0.08 else rng.randint(0, 20) for _ in range(n)]
elif kind == "ends":
    w = [1] * n
    w[0] = w[-1] = 10**6
elif kind == "big":
    w = arr(n, 900000, 10**6)
else:
    w = arr(n, 0, 1000)
need_h = 0
while (1 << need_h) < n:
    need_h += 1
mode = A[3] if len(A) > 3 else "rand"
h = {"tight": need_h, "one": need_h + 1, "two": need_h + 2, "max": 12, "short": need_h - 1, "rand": rng.randint(need_h, need_h + 4)}[mode]
h = max(1, min(12, h))
print(n, h)
print(*w)
