import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, kind = A[1], A[2], A[3], A[4]
recipes = []
if kind == "forced":
    n = min(n, m) - 1
    for i in range(1, n + 1):
        slow = top - rng.randrange(top // 2 + 1)
        fast = rng.randint(1, max(1, top // 4))
        recipes += [(slow, [i]), (fast, [i + 1])]
    recipes += [(rng.randint(1, max(1, top // 4)), [n + 1]), (rng.randint(1, max(1, top // 4)), [n + 1])]
elif kind == "shared":
    room = 20000 // (2 * n)
    for i in range(n):
        recipes.append((rng.randint(1, top), [1][:room]))
        recipes.append((rng.randint(1, top), []))
elif kind == "impossible":
    for i in range(n):
        a = [1] + ([rng.randint(2, m)] if m > 1 and rng.random() < 0.3 else [])
        b = [1] if i < 3 else [rng.randint(1, m)]
        recipes += [(rng.randint(1, top), a), (rng.randint(1, top), b)]
else:
    left = 20000
    most = 1 if kind == "single" else 3
    for i in range(2 * n):
        k = min(left, m, rng.randint(0, most))
        if kind == "dense":
            k = min(left, m, 2)
        left -= k
        recipes.append((rng.randint(1, top), rng.sample(range(1, m + 1), k)))
print(len(recipes) // 2, m)
for h, tools in recipes:
    print(h, len(tools), *tools)
