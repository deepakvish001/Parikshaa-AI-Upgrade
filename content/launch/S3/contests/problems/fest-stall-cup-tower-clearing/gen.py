import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "tiny":
    a = [rng.randint(1, 3) for _ in range(n)]
elif kind == "small":
    a = [rng.choice([2, 2, 3, 3, 4, 1]) for _ in range(n)]
elif kind == "nest":
    a = []
    def put(v, depth):
        for _ in range(v):
            if depth < 6 and rng.random() < 0.35:
                put(rng.choice([x for x in range(2, 6) if x != v]), depth + 1)
            a.append(v)
    while len(a) < n:
        put(rng.randint(2, 5), 0)
    a = a[:n]
elif kind == "never":
    a = [n] * (n - 1) + [1] if n > 1 else [1]
    a = [100000] * n if n > 1000 else a
elif kind == "waves":
    half = 2
    a = []
    v = 2
    while len(a) < n:
        a += [v] * (v - 1)
        v += 1
    top = v - 1
    for w in range(top, 1, -1):
        a.append(w)
    a = a[:n]
elif kind == "deep":
    pairs = n // 2
    a = []
    vals = [2 + (i % 2) * 1 for i in range(n)]
    stack = []
    while len(a) + 2 * len(stack) < n - 4:
        v = 3 if len(stack) % 2 else 2
        stack.append(v)
        a += [v] * 1
    for v in reversed(stack):
        a += [v] * (v - 1)
    a = a[:n]
elif kind == "ones":
    a = [1] * n
else:
    a = [rng.randint(1, 100000) for _ in range(n)]
print(len(a))
print(*a)
