import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n = A[1]
q = A[2]
kind = A[3]
if kind == "same":
    t = [rng.randint(-60, 60)] * n
elif kind == "two":
    t = [rng.choice([-1, 1]) for _ in range(n)]
elif kind == "up":
    t = sorted(rng.randint(-60, 60) for _ in range(n))
elif kind == "down":
    t = sorted((rng.randint(-60, 60) for _ in range(n)), reverse=True)
elif kind == "frost":
    t = [rng.randint(-60, -1) for _ in range(n)]
elif kind == "limits":
    t = [rng.choice([-60, 60]) for _ in range(n)]
elif kind == "small":
    t = [rng.randint(-3, 3) for _ in range(n)]
else:
    t = [rng.randint(-60, 60) for _ in range(n)]
print(n, q)
print(*t)
for _ in range(q):
    a = rng.randint(1, n)
    b = rng.randint(1, n)
    l, r = min(a, b), max(a, b)
    if kind in ("same", "limits") and rng.random() < 0.5:
        l, r = 1, n
    print(l, r)
