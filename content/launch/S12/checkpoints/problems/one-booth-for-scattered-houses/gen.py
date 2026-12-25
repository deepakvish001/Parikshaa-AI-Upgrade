import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
pts = []
if kind == "small":
    s = rng.randint(1, 8)
    pts = [(rng.randint(-s, s), rng.randint(-s, s)) for _ in range(n)]
elif kind == "same":
    p = (rng.randint(-5, 5), rng.randint(-5, 5))
    pts = [p] * n
elif kind == "diag":
    sign = rng.choice([1, -1])
    pts = [(k, sign * k + rng.randint(0, 1)) for k in (rng.randint(-8, 8) for _ in range(n))]
elif kind == "line":
    pts = [(rng.randint(-10, 10), 3) for _ in range(n)]
elif kind == "random":
    pts = [(rng.randint(-10**9, 10**9), rng.randint(-10**9, 10**9)) for _ in range(n)]
elif kind == "longdiag":
    sign = 1 if A[0] % 2 else -1
    pts = [(10**9, sign * 10**9), (-(10**9), -sign * 10**9)]
    while len(pts) < n:
        k = rng.randint(-(10**9), 10**9)
        pts.append((k, sign * k))
elif kind == "corners":
    big = 10**9
    base = [(big, big), (-big, -big), (big, -big), (-big, big)]
    pts = [base[i % 4] for i in range(n)]
elif kind == "oddcorner":
    big = 10**9
    pts = [(big, big - 1), (-big, -big), (big - 1, -big), (-big, big)]
    while len(pts) < n:
        pts.append((rng.randint(-5, 5), rng.randint(-5, 5)))
else:
    s = 10**6
    cx, cy = rng.randint(-10**8, 10**8), rng.randint(-10**8, 10**8)
    pts = [(cx + rng.randint(-s, s), cy + rng.randint(-s, s)) for _ in range(n)]
rng.shuffle(pts)
print(len(pts))
for p, q in pts:
    print(p, q)
