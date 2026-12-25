import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

r, c, kind, top, price = A[1], A[2], A[3], A[4], A[5]


def cell(i, j):
    part = (i + j) / max(1, r + c - 2)
    if kind == "sorted":
        return int(top * part)
    if kind == "back":
        return int(top * (1 - part))
    if kind == "noise":
        return min(top, max(0, int(top * part) + rng.randint(-top // 4, top // 4)))
    if kind == "saddle":
        x = j / max(1, c - 1) - i / max(1, r - 1)
        return min(top, max(0, int(top * (x + 1) / 2) + rng.randint(-top // 9, top // 9)))
    if kind == "saddle2":
        x = i / max(1, r - 1) - j / max(1, c - 1)
        return min(top, max(0, int(top * (x + 1) / 2) + rng.randint(-top // 9, top // 9)))
    if kind == "two":
        return rng.choice((0, top))
    if kind == "same":
        return top
    if kind == "corner":
        return top if i + j == 0 else 0
    if kind == "blocks":
        return min(top, ((i // 3 * 7 + j // 3 * 5) % 4) * top // 4 + rng.randint(0, top // 5))
    return rng.randint(0, top)


print(r, c)
for i in range(r):
    print(*[cell(i, j) for j in range(c)])
for i in range(r):
    if kind == "corner":
        print(*[price if i + j == 0 else 1 for j in range(c)])
    elif kind == "heavy" or rng.random() < 0.1:
        print(*[rng.choice((1, 1, price)) for j in range(c)])
    else:
        print(*[rng.randint(1, price) for j in range(c)])
