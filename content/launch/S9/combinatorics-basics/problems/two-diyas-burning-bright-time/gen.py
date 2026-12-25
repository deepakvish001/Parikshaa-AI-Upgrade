import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
how = A[3] if len(A) > 3 else "any"
top = 10**9 if n > 12 else 20
def one(lo, hi):
    a = rng.randint(lo, hi - 1)
    return (a, rng.randint(a + 1, hi))
if kind == "same":
    d = [(0, top)] * n
elif kind == "nested":
    d = [(i, top - i) for i in range(n)] if top > 2 * n else [(rng.randint(0, 4), rng.randint(15, 20)) for _ in range(n)]
elif kind == "apart":
    step = max(2, top // n)
    d = [(i * step, i * step + step - 1) for i in range(n)]
elif kind == "touch":
    step = max(1, top // n)
    d = [(i * step, (i + 1) * step) for i in range(n)]
elif kind == "long":
    d = [(rng.randint(0, top // 10), rng.randint(top - top // 10, top)) for _ in range(n)]
elif kind == "tiny":
    d = [one(0, 4) for _ in range(n)]
else:
    d = [one(0, top) for _ in range(n)]
rng.shuffle(d)
k = {"one": 1, "two": min(2, n), "all": n, "half": max(1, n // 2)}.get(how, rng.randint(1, n))
print(n, k)
for a, b in d:
    print(a, b)
