import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
t = A[3]
def shuffle():
    p = list(range(1, t + 1))
    rng.shuffle(p)
    return p
def swap():
    p = list(range(1, t + 1))
    a, b = rng.sample(range(t), 2)
    p[a], p[b] = p[b], p[a]
    return p
def turn():
    return [i % t + 1 for i in range(1, t + 1)]
def run(goal, p, way):
    if way == 1:
        return [p[h - 1] for h in goal]
    if way == 2:
        return [p.index(h) + 1 for h in goal]
    return goal
if kind == "swaps":
    cards = [swap() for _ in range(n)]
elif kind == "turns":
    cards = [turn() for _ in range(n)]
elif kind == "same":
    one = swap()
    cards = [one for _ in range(n)]
elif kind == "identity":
    cards = [list(range(1, t + 1)) if rng.random() < 0.5 else swap() for _ in range(n)]
elif kind == "pool":
    pool = [swap(), turn(), shuffle()]
    cards = [rng.choice(pool) for _ in range(n)]
else:
    cards = [shuffle() for _ in range(n)]
goal = list(range(1, t + 1))
if kind == "miss":
    goal = shuffle()
elif kind == "home":
    pass
elif kind == "late":
    for j in range(n // 2, n):
        goal = run(goal, cards[j], rng.randint(1, 2))
else:
    for p in cards:
        goal = run(goal, p, rng.randrange(3))
print(n, t)
print(*goal)
for p in cards:
    print(*p)
