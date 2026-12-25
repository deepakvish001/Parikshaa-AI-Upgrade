import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def perm(n):
    p = list(range(1, n + 1))
    rng.shuffle(p)
    return p


n, total, kind, most, far = A[1:6]
names = perm(n)
if kind == "path":
    up = [i for i in range(n)]
elif kind == "star":
    up = [0, 0] + [1] * (n - 2)
elif kind == "broom":
    up = [i if i < n // 2 else n // 2 for i in range(n)]
elif kind == "caterpillar":
    up = [0] + [i if i < n // 2 else rng.randint(1, max(1, n // 2)) for i in range(1, n)]
elif kind == "binary":
    up = [(i + 1) // 2 for i in range(n)]
elif kind == "legs":
    legs = max(2, int(n**0.5))
    up = [0] + [1 if i <= legs else i + 1 - legs for i in range(1, n)]
elif kind == "deep":
    up = [0] + [rng.randint(max(1, i - 3), i) for i in range(1, n)]
else:
    up = [0] + [rng.randint(1, i) for i in range(1, n)]
rows = [(up[i], i + 1) for i in range(1, n)]
rng.shuffle(rows)
nights = []
while total > 0:
    k = min(total, n, max(1, most if most <= 3 or rng.random() < 0.3 else rng.randint(1, most)))
    total -= k
    if rng.random() < 0.3 and k < n:
        start = rng.randint(1, n - k + 1)
        camps = list(range(start, start + k))
    else:
        camps = rng.sample(range(1, n + 1), k)
    rng.shuffle(camps)
    style = rng.random()
    reach = [min(n, rng.randint(far // 2, far)) for _ in camps]
    if style < 0.2:
        reach = [min(n, far)] * k
    elif style < 0.35:
        reach[rng.randrange(k)] = rng.randint(0, max(1, far // 8))
    elif style < 0.5:
        reach = [min(n, rng.randint(0, far)) for _ in camps]
    nights.append((k, camps, reach))
print(n, len(nights))
for u, v in rows:
    a, b = names[u - 1], names[v - 1]
    print(*((a, b) if rng.random() < 0.5 else (b, a)))
for k, camps, reach in nights:
    print(k, *(t for c, r in zip(camps, reach) for t in (names[c - 1], r)))
