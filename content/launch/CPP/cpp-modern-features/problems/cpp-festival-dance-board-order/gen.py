import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kind = A[1], A[2], A[3]
top = {"ties": 2, "points": 3, "faults": 1, "big": 900000}.get(kind, 8)
names = []
seen = set()
while len(names) < n:
    s = "".join(rng.choice("abcde" if n < 20 else "abcdefghij") for _ in range(rng.randint(1, 8 if n > 20 else 3)))
    if s not in seen:
        seen.add(s)
        names.append(s)
pts = {}
print(n, q)
for s in names:
    p = 1 if kind == "faults" else rng.randint(0, top)
    f = 0 if kind == "points" else rng.randint(0, top)
    pts[s] = p
    print(s, p, f)
for _ in range(q):
    s = rng.choice(names)
    d = 0 if kind == "faults" else rng.randint(-2, 2) if kind != "big" else rng.randint(-1000, 1000)
    d = max(d, -pts[s])
    pts[s] += d
    print(s, d, 0 if kind == "points" else rng.randint(0, 2) if kind != "big" else rng.randint(0, 50))
