import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
v = []
if kind == "small":
    for i in range(n):
        a = rng.randint(0, 40)
        v.append((a, a + rng.randint(1, 6)))
elif kind == "nested":
    top = 60 if n < 100 else 10**9
    for i in range(n):
        a = rng.randint(0, top - 1)
        longv = rng.random() < 0.2
        span = max(1, top // 5 if longv else top // (n * 20) + 2)
        v.append((a, min(top, a + rng.randint(1, span))))
elif kind == "equal":
    t = 0
    step = rng.randint(1, 3)
    for i in range(n):
        d = rng.randint(1, 3)
        v.append((t, t + d))
        t += d + rng.choice([0, step, step])
elif kind == "touch":
    t = 0
    for i in range(n):
        d = rng.randint(1, 5)
        v.append((t, t + d))
        t += d + rng.choice([0, 0, 1, 2, 7])
elif kind == "spread":
    t = 0
    for i in range(n):
        d = rng.randint(1, 50)
        g = rng.randint(1, 2 * (10**9 // n) - 100 if n > 1 else 10)
        if t + d > 10**9:
            t = 0
        v.append((t, min(10**9, t + d)))
        t += d + max(1, min(g, 10**9 // n))
elif kind == "far":
    v = [(0, 1), (10**9 - 1, 10**9)]
    while len(v) < n:
        v.append((0, 1))
elif kind == "umbrella":
    top = 10**9 if n > 100 else 100
    v.append((0, top // 2))
    for i in range(n - 1):
        a = rng.randint(1, top - 10)
        v.append((a, a + rng.randint(1, 3)))
rng.shuffle(v)
print(len(v), m)
for a, b in v:
    print(a, b)
