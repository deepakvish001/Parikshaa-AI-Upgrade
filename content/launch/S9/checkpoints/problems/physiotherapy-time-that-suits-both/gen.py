import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
def make(count, top):
    pts = sorted(rng.sample(range(top + 1), 2 * count))
    out = [(pts[2 * i], pts[2 * i + 1]) for i in range(count)]
    rng.shuffle(out)
    return out
def chop(count, step, offset, length):
    out = [(offset + i * step, offset + i * step + length) for i in range(count)]
    rng.shuffle(out)
    return out
if kind == "small":
    top = 2 * (n + m) + rng.randint(2, 20)
    a, b = make(n, top), make(m, top)
    k = rng.randint(1, 4)
elif kind == "wide":
    top = 2 * (n + m) + rng.randint(5, 40)
    a = make(n, top)
    b = make(m, top)
    k = 1
elif kind == "large":
    a, b = make(n, 10**9), make(m, 10**9)
    k = rng.randint(1, 1000)
elif kind == "comb":
    a = chop(n, 1000, 0, 900)
    b = chop(m, 1000, 500, 900)
    k = 400
elif kind == "onelong":
    a = [(0, 10**9)]
    b = chop(m, 40000, 0, 30000)
    n = 1
    k = 30000
else:
    a = chop(n, 40000, 0, 1)
    b = chop(m, 40000, 5, 1)
    k = 1
print(n, m, k)
for l, r in a + b:
    print(l, r)
