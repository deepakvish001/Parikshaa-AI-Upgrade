import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


# Args: seed hub n | seed chain n | seed ring n | seed tree n | seed full n  (or: seed n top percent)
if isinstance(A[1], str):
    mode = A[1]
    n = A[2]
    take = [rng.randint(500000, 1000000) for _ in range(n)]
    save = [[0] * n for _ in range(n)]
    if mode == "hub":  # one slow book whose template helps every other book
        hub = rng.randrange(n)
        take[hub] = 1000000
        for i in range(n):
            if i != hub:
                take[i] = rng.randint(500000, 600000)
                save[hub][i] = take[i] - rng.randint(1, 1000)
    elif mode == "chain":  # book i is helped only by book i + 1
        for i in range(n - 1):
            save[i + 1][i] = take[i] - rng.randint(1, 1000)
    elif mode == "ring":  # a circle of help: one book must pay in full
        order = list(range(n))
        rng.shuffle(order)
        for a, b in zip(order, order[1:] + order[:1]):
            save[a][b] = take[b] - rng.randint(1, 100000)
    elif mode == "tree":  # book i is helped only by its parent in a binary tree
        order = list(range(n))
        rng.shuffle(order)
        for at in range(1, n):
            save[order[(at - 1) // 2]][order[at]] = take[order[at]] - rng.randint(1, 1000)
    else:  # full: any template saves a whole book
        save = [[take[i] if i != j else 0 for i in range(n)] for j in range(n)]
    print(n)
    print(*take)
    for row in save:
        print(*row)
    sys.exit(0)

n, top, percent = A[1], A[2], A[3]
take = arr(n, max(1, top // 2), top)
print(n)
print(*take)
for j in range(n):
    print(*[rng.randint(0, take[i]) if i != j and rng.randrange(100) < percent else 0 for i in range(n)])
