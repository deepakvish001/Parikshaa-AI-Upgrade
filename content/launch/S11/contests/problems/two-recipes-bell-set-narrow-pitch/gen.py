import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
big = n > 12
top = 10**9 if big else 30
rules = []
pitch = [[rng.randint(1, top), rng.randint(1, top)] for _ in range(n)]


def pick():
    return rng.randint(1, n), rng.randint(1, 2)


if kind == "impossible":
    a = rng.randint(1, n)
    b = rng.randint(1, n)
    for s in (1, 2):
        for t in (1, 2):
            rules.append((a, s, b, t))
if kind == "equal":
    pitch = [[7, 7] for _ in range(n)]
if kind == "two":
    pitch = [[rng.choice([1, top]), rng.choice([1, top])] for _ in range(n)]
if kind == "chain":
    order = list(range(1, n + 1))
    rng.shuffle(order)
    pitch = [[rng.randint(1, top // 3), rng.randint(2 * (top // 3), top)] for _ in range(n)]
    for a, b in zip(order, order[1:]):
        rules.append((a, 1, b, 2))
    mid = order[n // 2]
    pitch[order[0] - 1][1] = top
    rules.append((mid, 2, mid, 2))
if kind == "planted":
    hidden = [rng.randint(1, 2) for _ in range(n)]
    base = top // 2
    for i in range(n):
        pitch[i][hidden[i] - 1] = base + rng.randint(0, max(1, top // 50))
    while len(rules) < m:
        i, s = pick()
        j, t = pick()
        if not (hidden[i - 1] == s and hidden[j - 1] == t):
            rules.append((i, s, j, t))
if kind == "low":
    # the cheap recipes all sit together but clash in a cycle
    pitch = [[rng.randint(1, max(2, top // 100)), rng.randint(top // 2, top)] for _ in range(n)]
    for i in range(1, n):
        rules.append((i, 1, i + 1, 1))
while len(rules) < m:
    i, s = pick()
    j, t = pick()
    if kind in ("chain",) and rng.random() < 1:
        break
    rules.append((i, s, j, t))
rules = rules[:m]
print(n, len(rules))
for a, b in pitch:
    print(a, b)
for r in rules:
    print(*r)
