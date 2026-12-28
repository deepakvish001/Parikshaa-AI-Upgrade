import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, n, kind = A
import math
out = [str(t)]
for _ in range(t):
    full = kind in ("full", "ring")
    m = n if full else rng.randint(1, n)
    k = n if full else rng.randint(1, n)
    mode = kind if kind != "mix" else rng.choice(["far", "facing", "touch", "cross", "row", "close"])
    R = 9000 if full or kind == "wide" else rng.choice([3, 5, 9])
    if mode == "ring":
        turn = rng.uniform(0, math.pi)
        tea, toy = [], []
        for many, crowd, s in ((m, tea, 1), (k, toy, -1)):
            for _ in range(many):
                u = rng.uniform(0, 2 * math.pi)
                r = 3800 if rng.random() < 0.7 else rng.uniform(0, 3800)
                crowd.append((round(s * 3900 * math.cos(turn) + r * math.cos(u)), round(s * 3900 * math.sin(turn) + r * math.sin(u))))
    elif mode in ("far", "wide", "full", "close"):
        turn = rng.uniform(0, 2 * math.pi)
        a, b = math.cos(turn), math.sin(turn)
        half = R * (0.05 if mode in ("close", "full") else rng.uniform(0.1, 0.5))
        shift = rng.uniform(-R / 3, R / 3)
        tea, toy = [], []
        while len(tea) < m or len(toy) < k:
            x, y = rng.randint(-R, R), rng.randint(-R, R)
            s = a * x + b * y - shift
            if s >= half and len(tea) < m:
                tea.append((x, y))
            elif s <= -half and len(toy) < k:
                toy.append((x, y))
    elif mode == "facing":
        a, b = rng.choice([(1, 0), (0, 1), (1, 1), (1, -2), (2, 1), (3, -1), (-1, 0), (-1, 1)])
        gap = rng.randint(1, 3)
        tea = [(rng.randint(-R, R), rng.choice([0, 0, 1, 2])) for _ in range(m)]
        toy = [(rng.randint(-R, R) + rng.choice([0, 2 * R]), -gap - rng.choice([0, 0, 1])) for _ in range(k)]
        tea = [(-b * p + a * q, a * p + b * q) for p, q in tea]
        toy = [(-b * p + a * q, a * p + b * q) for p, q in toy]
    elif mode == "touch":
        tea = [(rng.randint(0, R), rng.randint(-R, R)) for _ in range(m)]
        toy = [(rng.randint(-R, 0), rng.randint(-R, R)) for _ in range(k)]
        if rng.random() < 0.5:
            tea[0] = toy[0]
    elif mode == "row":
        a, b = rng.choice([(1, 0), (1, 1), (2, -1), (0, 1)])
        mid = rng.randint(-R, R)
        tea = [(a * p, b * p) for p in (mid + rng.randint(0, R) for _ in range(m))]
        toy = [(a * p, b * p) for p in (mid - rng.randint(0, R) for _ in range(k))]
    else:
        tea = [(rng.randint(-R, R), rng.randint(-R, R)) for _ in range(m)]
        toy = [(rng.randint(-R, R), rng.randint(-R, R)) for _ in range(k)]
        if rng.random() < 0.4:
            toy = [(x // 3, y // 3) for x, y in toy]
    out.append("%d %d" % (m, k))
    out += ["%d %d" % p for p in tea + toy]
print("\n".join(out))
