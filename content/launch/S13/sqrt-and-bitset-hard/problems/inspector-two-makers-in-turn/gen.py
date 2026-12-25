import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, q, kinds, mode = A[1], A[2], A[3], A[4]
if mode == "star":
    maker = [1 if rng.random() < 0.5 else rng.randint(2, n) for _ in range(n)]
elif mode == "blocks":
    maker = []
    while len(maker) < n:
        maker += [rng.randint(1, kinds)] * rng.randint(1, max(1, n // (3 * kinds)))
    maker = maker[:n]
elif mode == "even":
    maker = [i % kinds + 1 for i in range(n)]
    rng.shuffle(maker)
else:
    maker = [rng.randint(1, kinds) for _ in range(n)]
print(n, q)
print(*maker)
pairs = [(a, b) for a in range(1, kinds + 1) for b in range(1, a)] if mode == "even" else []
rng.shuffle(pairs)
for x in range(q):
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if mode == "star":
        a, b = 1, rng.randint(2, n)
    elif pairs:
        a, b = pairs[x % len(pairs)]
    else:
        a, b = rng.sample(range(1, min(n, kinds + 1) + 1), 2)
    if mode != "star" and rng.random() < 0.5:
        a, b = b, a
    print(l, r, a, b)
