import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, w, kind = A[1], A[2], A[3]
if kind == "random":
    d = [rng.randint(-w, w) for _ in range(n)]
elif kind == "small":
    s = max(1, w // 4)
    d = [rng.randint(-s, s) for _ in range(n)]
elif kind == "swing":
    d = [w if i % 2 == 0 else -w for i in range(n)]
elif kind == "almost":
    d = [(w - 1) if i % 2 == 0 else -(w - 1) for i in range(n)]
elif kind == "halves":
    h = w // 2
    d = [h if i % 4 < 2 else -h for i in range(n)]
elif kind == "drift":
    s = min(10**9, max(1, 3 * w // max(2, n)))
    d = [rng.randint(0, s) for _ in range(n)]
elif kind == "tiny":
    d = [rng.choice((-1, 0, 1)) for _ in range(n)]
elif kind == "huge":
    d = [rng.choice((-1, 1)) * 10**9 for _ in range(n)]
elif kind == "zero":
    d = [0] * n
else:
    d = [rng.randint(-1, 1) for _ in range(n)]
    for _ in range(3):
        d[rng.randrange(n)] = rng.choice((-1, 1)) * min(w, 10**9)
print(n, w)
print(*d)
