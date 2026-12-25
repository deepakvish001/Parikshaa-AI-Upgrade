import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, d, hi, kind = A[1:5]
B = [[0] * d for _ in range(n)]
if kind == "groups":
    # every box has one kind only, all boxes of a kind are equal: the limit is tight
    for i in range(n):
        j = i % d if i < d * (n // d) else rng.randrange(d)
        B[i][j] = max(1, hi >> j)
    if n // d % 2 == 0 and n > d:
        B[d - 1], B[d % n] = B[d % n][:], B[d - 1][:]
elif kind == "sparse":
    for row in B:
        for j in range(d):
            if rng.randint(1, 3) == 1:
                row[j] = rng.randint(0, hi)
elif kind == "against":
    # what one box has much of, another kind lacks
    for row in B:
        x = rng.randint(0, hi)
        for j in range(d):
            row[j] = x if j % 2 else hi - x
        row[rng.randrange(d)] = rng.randint(0, hi)
elif kind == "powers":
    for i, row in enumerate(B):
        for j in range(d):
            row[j] = min(hi, 1 << ((i * (j + 1) + j) % 20))
elif kind == "light":
    # the last kind sits only in boxes that are light in all
    for i, row in enumerate(B):
        if i % 2:
            row[d - 1] = 1
        else:
            for j in range(max(1, d - 1)):
                row[j] = rng.randint(hi // 2, hi)
elif kind == "same":
    B = [[hi] * d for _ in range(n)]
elif kind == "zero":
    pass
elif kind == "near":
    # nearly equal columns, so that the equations are almost dependent
    for row in B:
        x = rng.randint(0, hi - 1)
        for j in range(d):
            row[j] = x + rng.randint(0, 1)
else:
    for row in B:
        for j in range(d):
            row[j] = rng.randint(0, hi)
rng.shuffle(B)
print(n, d)
for row in B:
    print(*row)
