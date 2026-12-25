import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, top, turn, shape = A[1], A[2], A[3], A[4], A[5]
bend = [rng.randint(1, turn) for _ in range(n)]
if shape == "same":
    cost = [[top] * m for _ in range(n)]
elif shape == "spiral":
    # a cheap line climbs all the way round and does not close
    cost = [[rng.randint(top // 2 + 1, top) for _ in range(m)] for _ in range(n)]
    for i in range(n):
        for h in range(i * m // n, (i + 1) * m // n + 1):
            if h < m:
                cost[i][h] = rng.randint(1, max(1, top // 9))
elif shape == "valley":
    # panel 1 is flat, the other panels are cheap only near one height
    cost = []
    spot = rng.randrange(m)
    for i in range(n):
        if i == 0:
            cost.append([rng.randint(max(1, top - 3), top) for _ in range(m)])
        else:
            cost.append([min(top, 1 + abs(h - spot) * max(1, top // m) + rng.randint(0, 2)) for h in range(m)])
elif shape == "bands":
    # several cheap heights with walls between them
    good = sorted(rng.sample(range(m), min(m, 6)))
    cost = [[top - rng.randint(0, top // 9) for _ in range(m)] for _ in range(n)]
    for i in range(n):
        for h in good:
            for g in range(max(0, h - 1), min(m, h + 2)):
                if rng.random() < 0.6:
                    cost[i][g] = rng.randint(1, max(1, top // 5))
elif shape == "far":
    # the cheap holes of the panels lie at the two ends in turn
    cost = [[top - rng.randint(0, top // 20) for _ in range(m)] for _ in range(n)]
    for i in range(n):
        cost[i][0 if i % 2 else m - 1] = 1
elif shape == "sparse":
    cost = [[top if rng.random() < 0.8 else rng.randint(1, max(1, top // 4)) for _ in range(m)] for _ in range(n)]
else:
    cost = [[rng.randint(1, top) for _ in range(m)] for _ in range(n)]
if shape == "lastseam":
    bend = [1] * (n - 1) + [turn]
if shape == "far" and m > 1000:
    bend = [turn] * n
print(n, m)
print(*bend)
for row in cost:
    print(*row)
