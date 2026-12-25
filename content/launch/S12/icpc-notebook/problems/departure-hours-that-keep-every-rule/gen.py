import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, K, m, kind = A[1], A[2], A[3], A[4]
secret = [rng.randint(1, K) for _ in range(n)]
spans = []
for i in range(n):
    if kind in ("free", "noclash", "clash", "cycle"):
        spans.append((1, K))
    elif kind == "tight":
        spans.append((max(1, secret[i] - rng.randint(0, 1)), min(K, secret[i] + rng.randint(0, 1))))
    else:
        a, b = rng.randint(1, K), rng.randint(1, K)
        spans.append((min(a, b, secret[i]), max(a, b, secret[i])))
rules = []
def pair():
    u = rng.randrange(n)
    v = (u + rng.randrange(1, n)) % n
    return u, v
if kind == "clash":
    rules = [(1, n - 2, n - 1, K), (2, n - 2, n - 1, K + 1)]
elif kind == "noclash":
    rules = [(1, n - 2, n - 1, K + 1), (2, n - 2, n - 1, K + 1)]
    m = max(m, 2)
elif kind == "cycle":
    rules = [(3, i + 1, i, 0) for i in range(n - 1)]
    rules.append((3, 0, n - 1, rng.randint(0, 1)))
while kind not in ("clash", "cycle") and len(rules) < m:
    u, v = pair()
    t = rng.randint(1, 3)
    if kind in ("noclash",) and max(u, v) >= n - 2:
        continue
    if kind == "wild":
        s = rng.randint(2, 2 * K) if t < 3 else rng.randint(-K, K)
    else:
        a, b = secret[u], secret[v]
        gap = rng.choice([0, 0, 0, 1, 2])
        s = a + b + gap if t == 1 else a + b - gap if t == 2 else a - b - gap
    rules.append((t, u, v, max(-120, min(120, s))))
print(n, K, len(rules))
for lo, hi in spans:
    print(lo, hi)
for t, u, v, s in rules:
    print(t, u + 1, v + 1, s)
