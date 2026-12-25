# Args: seed n spread [mode]. Prints one test: n tanks and the parent of each (0 for the main tank).
# Modes:
#   random (default): tanks join in a random order; each new tank hangs below one of the last
#                     `spread` tanks that joined, so a small spread makes a deep tree (spread 1: a chain).
#   up: the chain 1 - 2 - ... - n from the main tank 1, every pipe downhill (deepest, biggest total).
#   down: the chain n - (n - 1) - ... - 1 from the main tank n, every pipe uphill (deep, every reach 1).
#   mostly-up: like random, but numbers mostly grow away from the main tank, so reaches are long.
#   star: every tank hangs from one main tank.
#   broom: the downhill chain 1 - 2 - ... - spread, and every other tank hangs from tank spread.
#   zigzag: one deep chain from a random main tank whose pipes go downhill in short runs of 1..spread
#           and uphill between them, so tanks below an uphill pipe must still be measured.
#   away: the main tank is the lowest tank n; its only pipe goes uphill to tank 1, and a large
#         downhill tree hangs from tank 1, so the largest reach is not at the main tank.
import random
import sys

args = sys.stdin.readline().split()
seed, n, spread = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

parent = [0] * (n + 1)
if mode == "up":
    for v in range(2, n + 1):
        parent[v] = v - 1
elif mode == "down":
    for v in range(1, n):
        parent[v] = v + 1
elif mode == "broom":
    for v in range(2, n + 1):
        parent[v] = v - 1 if v <= spread else spread
elif mode == "zigzag":
    order = []
    i = 1
    while i <= n:
        size = rng.randint(1, spread)
        order.append(list(range(i, min(n, i + size - 1) + 1)))
        i += size
    # runs of consecutive numbers, the chain visits them from the lowest run to the highest
    chain = [v for run in reversed(order) for v in run]
    for a, b in zip(chain, chain[1:]):
        parent[b] = a
elif mode == "away":
    parent[1] = n
    for v in range(2, n):
        parent[v] = rng.randint(max(1, v - spread), v - 1)
elif mode == "star":
    root = rng.randint(1, n)
    for v in range(1, n + 1):
        if v != root:
            parent[v] = root
else:
    order = list(range(1, n + 1))
    if mode == "mostly-up":
        # small local shuffles of 1..n: later tanks are mostly lower (bigger numbers)
        for i in range(n - 1):
            if rng.random() < 0.01:
                order[i], order[i + 1] = order[i + 1], order[i]
    else:
        rng.shuffle(order)
    for i in range(1, n):
        j = rng.randint(max(0, i - spread), i - 1)
        parent[order[i]] = order[j]
print(n)
print(" ".join(map(str, parent[1:])))
