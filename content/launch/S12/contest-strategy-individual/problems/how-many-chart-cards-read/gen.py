import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
V = 9 if n <= 100 else 10**6
cards = [(rng.randint(1, V), rng.randint(1, V)) for _ in range(n)]
whole = sum(r + s for r, s in cards)
limit = rng.randint(1, whole)
if kind == "all":
    limit = whole
elif kind == "none":
    cards = [(r, s + V) for r, s in cards]
    limit = V
elif kind == "latecheap":
    cards = [(rng.randint(1, 2), rng.randint(V // 2 + 1, V)) if i < n // 2 else (rng.randint(1, 2), rng.randint(1, 2)) for i in range(n)]
    limit = max(1, n * V // 5)
elif kind == "slowread":
    cards = [(V if i == n // 3 else 1, rng.randint(1, V // 2 + 1) if i < 2 * n // 3 else 1) for i in range(n)]
    limit = max(1, n + V + n * V // 8)
elif kind == "quickread":
    cards = [(1, s) for _, s in cards]
    limit = sum(s for _, s in cards) // 2 + n
elif kind == "same":
    cards = [cards[0]] * n
    limit = rng.randint(1, sum(cards[0]) * n)
elif kind == "big":
    limit = 10**11
elif kind == "deep":
    limit = max(1, whole * 3 // 4)
print(n, limit)
for r, s in cards:
    print(r, s)
