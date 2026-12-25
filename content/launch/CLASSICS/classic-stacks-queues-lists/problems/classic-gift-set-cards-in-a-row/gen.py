import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "random":
    cards = [rng.randint(1, k + 2) for _ in range(n)]
else:
    groups = max(1, n // k)
    if kind in ("dup", "extra"):
        starts = [rng.randint(1, 3) for _ in range(groups)]
    elif kind == "apart":
        base = rng.sample(range(1, groups * 3 + 1), groups)
        starts = [(b - 1) * k + 1 for b in base]
    elif kind == "high":
        starts = [10**9 - k + 1 - rng.randint(0, 2 * groups) for _ in range(groups)]
    elif kind == "wide":
        starts = [rng.randint(1, 10**9 - k) for _ in range(groups)]
    else:
        starts = [rng.randint(1, 2 * n + 1) for _ in range(groups)]
    cards = [s + j for s in starts for j in range(k)]
    if kind == "off":
        cards[rng.randrange(len(cards))] += 1
    if kind == "shifted":
        cards[rng.randrange(len(cards))] += k
    if kind == "extra":
        cards.append(rng.randint(1, 5))
rng.shuffle(cards)
print(len(cards), k)
print(*cards)
