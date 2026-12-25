import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

a, b, k, kind = A[1], A[2], A[3], A[4]
pairs = set()
if kind == "full":
    pairs = {(x, y) for x in range(1, a + 1) for y in range(1, b + 1)}
elif kind == "block":
    spare, deg = A[5], A[6]
    group = A[7]
    ys = list(range(1, b + 1))
    rng.shuffle(ys)
    xs = list(range(1, a + 1))
    rng.shuffle(xs)
    shared = ys[: min(b, group + spare)]
    for x in xs[:group]:
        for y in rng.sample(shared, min(len(shared), deg)):
            pairs.add((x, y))
    for x in xs[group:]:
        for y in rng.sample(ys, min(b, deg + 2)):
            pairs.add((x, y))
elif kind == "over":
    for x in range(1, a + 1):
        pairs.add((x, rng.randint(1, max(1, min(b, a - 1)))))
elif kind == "regular":
    deg = A[5]
    for x in range(1, a + 1):
        for y in rng.sample(range(1, b + 1), min(b, deg)):
            pairs.add((x, y))
else:
    for _ in range(k):
        pairs.add((rng.randint(1, a), rng.randint(1, b)))
pairs = list(pairs)
rng.shuffle(pairs)
pairs = pairs[:k]
print(a, b, len(pairs))
for x, y in pairs:
    print(x, y)
