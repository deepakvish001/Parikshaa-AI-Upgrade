import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A[0], A[1], A[2], A[3]
out = [str(t)]
for _ in range(t):
    k = n if kind in ("full", "many") else rng.randint(4, n)
    m = rng.randint(1, max(1, min(400, k // 3)))
    ahead = rng.randint(1, max(1, min(30, k // 4)))
    if kind == "full":
        m, ahead = rng.choice([7, 30, 365]) if k > 1500 else 7, 30
    if kind == "short":
        m = rng.randint(1, min(2, k - 2))
        ahead = rng.randint(1, min(30, k - max(2, m + 1)))
    first = rng.randint(max(2, m + 1), k - ahead)
    stride = rng.randint(1, 4)
    if kind == "full":
        first, stride = max(400, m + 1) if k > 1500 else 20, 1
    if kind == "many":
        first, stride = max(2, m + 1), 1
    shape = [rng.randint(0, 200) for _ in range(m)]
    slope = rng.choice([0, 0, 5, -5]) * (1 if k < 100 else 100 / k)
    x = []
    for i in range(k):
        if kind == "few":
            v = rng.choice([3, 3, 3, 4, 6])
        elif kind == "calm":
            v = 50 + shape[i % m] if i < k * 2 // 3 else 50 + rng.randint(0, 300)
        elif kind == "burst":
            v = 100 + shape[i % m] + rng.randint(0, 5) + (rng.randint(0, 5000) if i > k // 2 else 0)
        else:
            v = 400 + shape[i % m] + slope * i + rng.randint(-20, 20)
        x.append(int(min(10000, max(0, v))))
    out += ["%d %d %d %d %d" % (k, m, first, ahead, stride), " ".join(map(str, x))]
print("\n".join(out))
