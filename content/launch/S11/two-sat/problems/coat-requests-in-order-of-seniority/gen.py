import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, q, kind = A[1], A[2], A[3], A[4]
def lit(i, red):
    return i if red else -i
rules = []
reqs = [lit(rng.randint(1, n), rng.randint(0, 1)) for _ in range(q)]
hidden = [rng.randint(0, 1) for _ in range(n + 1)]
if kind == "random":
    rules = [(lit(rng.randint(1, n), rng.randint(0, 1)), lit(rng.randint(1, n), rng.randint(0, 1))) for _ in range(m)]
elif kind == "planted":
    while len(rules) < m:
        a, b = rng.randint(1, n), rng.randint(1, n)
        x, y = rng.randint(0, 1), rng.randint(0, 1)
        if x == hidden[a] or y == hidden[b]:
            rules.append((lit(a, x), lit(b, y)))
elif kind == "chain":
    for i in range(1, min(n, m)):
        rules.append((-i, i + 1))
    rules.append((-min(n, m), -1))
    reqs = [(i % n) + 1 for i in range(q)]
elif kind == "bluechain":
    for i in range(1, min(n, m)):
        rules.append((i, -(i + 1)))
    reqs = [-(n - i % n) for i in range(q - 1)] + [1]
elif kind == "stuck":
    for i in range(1, min(n, m - 4)):
        rules.append((-i, i + 1))
    rules += [(n, n - 1), (n, -(n - 1)), (-n, n - 1), (-n, -(n - 1))]
elif kind == "redfails":
    for i in range(1, n + 1):
        rules.append((-i, -i))
    reqs = [lit(rng.randint(1, n), 0) for _ in range(q)]
print(n, len(rules), len(reqs))
for a, b in rules:
    print(a, b)
print(*reqs)
