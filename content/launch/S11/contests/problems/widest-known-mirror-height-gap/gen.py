import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
big = 10**9 if A[0] % 2 == 0 or n > 1000 else 9
if kind in ("chain", "revchain", "up", "shuffled", "midchain"):
    m = n - 1
    pairs = [(i, i + 1) for i in range(1, n)]
    if kind == "revchain":
        pairs.reverse()
    if kind == "shuffled":
        rng.shuffle(pairs)
elif kind == "star":
    m = n - 1
    pairs = [(1, i) for i in range(2, n + 1)]
elif kind == "two":
    pairs = []
    for i in range(3, n + 1):
        pairs.append((i - 2, i))
    rng.shuffle(pairs)
    m = len(pairs)
else:
    if n < 2:
        m = 0
    pairs = [tuple(rng.sample(range(1, n + 1), 2)) for _ in range(m)]
if kind == "up":
    height = [(i - 1) * 10**9 for i in range(n + 1)]
    steps = [10**9] * m
else:
    label = list(range(1, n + 1))
    if kind in ("chain", "two", "random"):
        rng.shuffle(label)
    height = {}
    value = 0
    for i in range(1, n + 1):
        if kind == "star":
            value = rng.randint(0, big)
        else:
            value = rng.randint(0, big) if kind != "zero" else 0
        height[i] = value
    if kind in ("revchain", "shuffled", "midchain"):
        value = 0
        for i in range(1, n + 1):
            value += big if i > n // 2 or kind != "midchain" else -big
            height[i] = value
    steps = [max(-10**9, min(10**9, height[b] - height[a])) for a, b in pairs]
    pairs = [(label[a - 1], label[b - 1]) for a, b in pairs]
print(n, len(pairs))
for (a, b), d in zip(pairs, steps):
    if rng.random() < 0.5:
        a, b, d = b, a, -d
    print(a, b, d)
