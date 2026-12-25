import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
C = rng.randint(8, 20)
s = rng.randint(0, 6)
tools = 4
chance = 0.15
if kind == "norules":
    chance = 0.0
elif kind == "chain":
    chance = 1.0
elif kind == "dense":
    chance = 0.5
elif kind == "nochange":
    s = 0
elif kind == "bigchange":
    s = C
elif kind == "onetool":
    tools = 1
elif kind == "two":
    tools = 2
    s = rng.randint(1, 4)
t = [rng.randint(1, max(1, C // 2)) for _ in range(n)]
if kind == "tight":
    C, s = 12, rng.randint(1, 2)
    t = [rng.choice([3, 4, 5, 7]) for _ in range(n)]
    chance = 0.05
if kind in ("wide", "widefree"):
    C, s = 1000, rng.randint(1, 100)
    t = [rng.randint(100, 600) for _ in range(n)]
    chance = 0.0 if kind == "widefree" else 0.03
if kind == "heavy":
    C, s = 1000, 1000
    t = [1000] * n
    chance = 0.0
g = [rng.randint(1, tools) for _ in range(n)]
rules = [(x, y) for x in range(1, n + 1) for y in range(x + 1, n + 1) if rng.random() < chance]
rng.shuffle(rules)
print(n, len(rules), C, s)
print(*t)
print(*g)
for x, y in rules:
    print(x, y)
