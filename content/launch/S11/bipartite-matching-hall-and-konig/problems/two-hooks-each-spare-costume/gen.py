import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
n = A[2]
m = A[3]
pairs = []
if kind == "chain":
    pairs = [(i, i + 1) for i in range(1, n)]
    pairs += [(1, 1), (n, 1)]
    pairs = pairs[:m]
    while len(pairs) < m:
        x = rng.randint(1, n)
        pairs.append((x, x))
elif kind == "backchain":
    pairs = [(i, i + 1) for i in range(n - 1, 0, -1)]
    pairs += [(n, n)] * 3
    pairs = pairs[:m]
    while len(pairs) < m:
        pairs.append((rng.randint(1, n), rng.randint(1, n)))
elif kind == "blocks":
    while len(pairs) < m:
        s = rng.randint(0, max(0, (n - 1) // 3)) * 3 + 1
        pairs.append((min(n, s + rng.randint(0, 2)), min(n, s + rng.randint(0, 2))))
elif kind == "loops":
    pairs = [(x, x) for x in (rng.randint(1, n) for _ in range(m // 2))]
    while len(pairs) < m:
        pairs.append((rng.randint(1, n), rng.randint(1, n)))
    rng.shuffle(pairs)
elif kind == "star":
    pairs = [(1, rng.randint(1, n)) for _ in range(m)]
elif kind == "merge":
    step = 1
    while step < n and len(pairs) < m:
        for s in range(1, n - step + 1, 2 * step):
            pairs.append((rng.randint(s, s + step - 1), rng.randint(s + step, min(n, s + 2 * step - 1))))
        step *= 2
    pairs = pairs[:m]
    while len(pairs) < m:
        pairs.append((rng.randint(1, n), rng.randint(1, n)))
else:
    pairs = [(rng.randint(1, n), rng.randint(1, n)) for _ in range(m)]
print(n, len(pairs))
for x, y in pairs:
    print(x, y)
