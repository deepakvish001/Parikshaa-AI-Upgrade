import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
now = [rng.randint(0, 1) for _ in range(n)]
def yes(i):
    return i + 1 if now[i] else -(i + 1)
rules = []
def arrow(a, b):
    rules.append((yes(a), -yes(b)) if rng.random() < 0.5 else (-yes(b), yes(a)))
def never(a, b):
    rules.append((yes(a), yes(b)))
order = list(range(n))
rng.shuffle(order)
def ring(part):
    if len(part) > 1:
        for i in range(len(part)):
            arrow(part[i - 1], part[i])
if kind == "random":
    for _ in range(m):
        a, b = rng.randrange(n), rng.randrange(n)
        if rng.random() < 0.25:
            never(a, b)
        else:
            arrow(a, b)
elif kind in ("rings", "badsmall"):
    at = 0
    size = 1
    parts = []
    while at < n:
        size = rng.randint(1, 3) if kind == "rings" else size % 7 + 1
        parts.append(order[at:at + size])
        at += size
    for part in parts:
        ring(part)
        if rng.random() < 0.5 if kind == "rings" else len(part) < 4:
            never(part[0], part[-1])
    for i in range(1, len(parts), 5):
        arrow(parts[i][0], parts[i - 1][0])
elif kind == "chain":
    for i in range(n - 1):
        arrow(order[i], order[i + 1])
elif kind == "deadchain":
    for i in range(n - 1):
        arrow(order[i], order[i + 1])
    never(order[-1], order[-1])
elif kind == "ring":
    ring(order)
elif kind == "tworings":
    ring(order[:n // 2])
    ring(order[n // 2:])
elif kind == "locked":
    for i in range(n):
        never(i, i)
elif kind == "free":
    pass
rules = rules[:60000]
rng.shuffle(rules)
print(n, len(rules))
print("".join(map(str, now)))
for a, b in rules:
    print(a, b)
