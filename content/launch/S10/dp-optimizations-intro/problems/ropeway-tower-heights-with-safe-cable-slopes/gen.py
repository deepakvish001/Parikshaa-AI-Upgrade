import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, V, kind = A[1], A[2], A[3]
lo, hi = [], []
if kind == "zero":
    d, e = 0, rng.randint(0, max(1, V // 3))
elif kind == "tight":
    d = rng.randint(0, max(1, V // 3))
    e = d
elif kind == "far":
    d = rng.randint(V // 2, V - 1)
    e = rng.randint(d, V)
elif kind == "wide":
    d, e = rng.randint(0, 2), V - rng.randint(0, 1)
else:
    d = rng.randint(0, max(1, V // 3))
    e = rng.randint(d, max(d, V - 1))
for i in range(n):
    if kind == "wide" or kind == "full":
        a, b = 1, V
    elif kind == "fixed":
        a = b = rng.randint(1, V)
    elif kind == "narrow":
        a = rng.randint(1, V)
        b = min(V, a + rng.randint(0, max(1, V // 20)))
    else:
        a, b = sorted((rng.randint(1, V), rng.randint(1, V)))
    lo.append(a)
    hi.append(b)
print(n, d, e)
for a, b in zip(lo, hi):
    print(a, b)
