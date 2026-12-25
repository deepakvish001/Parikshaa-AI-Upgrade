import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
top = 20 if n <= 60 else 10**9
if kind == "allsafe":
    w = [rng.randint(1, top) for _ in range(n)]
    cap, gap = 2 * top, 0
elif kind == "equal":
    v = rng.randint(1, top)
    w = [v] * n
    cap, gap = rng.choice([2 * v, 2 * v, max(1, 2 * v - 1)]), rng.choice([0, 0, 1])
elif kind == "two":
    x, y = rng.randint(1, top // 2), rng.randint(top // 2 + 1, top)
    w = [rng.choice([x, y]) for _ in range(n)]
    cap, gap = x + y, y - x
elif kind == "none":
    w = [rng.randint(1, top) for _ in range(n)]
    cap, gap = 2 * top, min(10**9, top)
elif kind == "gapedge":
    step = max(1, top // 10)
    w = [step * rng.randint(1, 10) for _ in range(n)]
    gap = step * rng.randint(1, 4)
    cap = step * rng.randint(6, 16)
elif kind == "distinct":
    w = rng.sample(range(1, max(top, n) + 1), n)
    cap, gap = 2 * top, 1
else:
    w = [rng.randint(1, top) for _ in range(n)]
    cap = rng.randint(top // 2, 2 * top)
    gap = rng.randint(0, top // 2)
rng.shuffle(w)
print(n, cap, gap)
print(*w)
