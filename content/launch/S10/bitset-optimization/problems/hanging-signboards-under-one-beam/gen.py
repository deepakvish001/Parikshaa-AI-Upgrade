import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
limit = 500000
small = n <= 20
if kind == "path":
    par = list(range(n))
elif kind == "star":
    par = [0] * n
elif kind == "binary":
    par = [i // 2 for i in range(1, n + 1)]
elif kind == "caterpillar":
    par = []
    for i in range(1, n + 1):
        par.append(0 if i == 1 else (i - 2 if i % 2 == 0 else i - 2 if i == 3 else i - 2))
    par = [0 if i == 1 else (i - 1 if i % 2 == 0 else i - 2) for i in range(1, n + 1)]
elif kind == "two":
    par = [0 if i <= 2 else i - 2 for i in range(1, n + 1)]
elif kind == "deep":
    par = [rng.randint(max(0, i - 3), i - 1) for i in range(1, n + 1)]
else:
    par = [rng.randint(0, i - 1) for i in range(1, n + 1)]
top = 20 if small else 400
w = [rng.randint(1, top) for _ in range(n)]
mode = A[3] if len(A) > 3 else "mid"
if mode == "heavy":
    w = [rng.randint(1, 3 if small else 40) * (1 if rng.random() < 0.6 else (7 if small else 4000)) for _ in range(n)]
if mode == "even":
    w = [2 * x for x in w]
if mode == "huge":
    w = [rng.randint(1000, 5000) for _ in range(n)]
total = sum(w)
c = rng.randint(1, max(1, total))
if mode == "huge":
    c = limit - rng.randint(0, 9)
if mode == "even":
    c |= 1
if mode == "all":
    c = total + rng.randint(0, 3)
c = max(1, min(c, limit))
print(n, c)
for a, b in zip(par, w):
    print(a, b)
