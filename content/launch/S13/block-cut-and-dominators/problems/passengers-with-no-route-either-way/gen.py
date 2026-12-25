import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# kind: where the new station goes; big: the largest number of passengers
n, kind, big = A[1], A[2], A[3]
edge = [1, 2]
print(n)
for i in range(n):
    k = len(edge)
    how = kind
    if kind == "mix":
        how = rng.choice(["any", "narrow", "narrow", "high", "low", "near"])
    if how == "any":
        x, y = sorted(rng.sample(range(k), 2))
    elif how == "narrow":  # between two neighbours, so the edge grows
        x = rng.randint(0, k - 2)
        y = x + 1
    elif how == "near":  # pushes a few stations off the edge
        x = rng.randint(0, k - 2)
        y = min(k - 1, x + rng.randint(1, 4))
    elif how == "side":  # all stations side by side
        x, y = 0, k - 1
    elif how == "high":  # at the far end
        x, y = k - 2, k - 1
    elif how == "low":  # at the start
        x, y = 0, 1
    elif how == "stairs":  # the end of the edge moves on, and one station leaves it
        x, y = max(0, k - 3 - rng.randint(0, 1)), k - 1
    elif how == "floor":  # b is always the station after the first one that stays
        x, y = 0, min(k - 1, 2)
    else:  # waves: the edge grows for a while, then most of it is pushed off
        if i % 40 < 36:
            x = rng.randint(max(0, k - 5), k - 2)
            y = min(k - 1, x + rng.randint(1, 2))
        else:
            x, y = sorted(rng.sample(range(k), 2))
    w = big if rng.random() < 0.3 else rng.randint(1, big)
    print(edge[x], edge[y], w)
    edge[x + 1:y] = [i + 3]
