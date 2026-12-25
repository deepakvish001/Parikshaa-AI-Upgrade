import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: seed n q top mode. mode 0: any roads, 1: a spanning tree first, 2: costs keep falling,
# 3: one village is named only in the last report, 4: a costly line first, then short cheaper roads,
# 5: the same few pairs again and again with falling costs
n, q = A[1], A[2]
print(n, q)
if A[4] >= 3:
    top = A[3]
    for i in range(q):
        if A[4] == 3:
            if i == q - 1:
                u, v = n, rng.randint(1, n - 1)
            else:
                u, v = rng.sample(range(1, n), 2)
            cost = rng.randint(1, top)
        elif A[4] == 4:
            if i < n - 1:
                u, v, cost = i + 1, i + 2, top - rng.randrange(100)
            else:
                u = rng.randint(1, n - 3)
                v = u + rng.randint(2, 3)
                cost = rng.randint(1, max(1, top - 100 - i * (top // (2 * q))))
        else:
            u = i % (n - 1) + 1
            v = u + 1
            cost = top - i * (top // (q + 1))
        print(u, v, cost)
    sys.exit()
for i in range(q):
    if A[4] and i < n - 1:
        u, v = rng.randint(1, i + 1), i + 2
    else:
        u, v = rng.sample(range(1, n + 1), 2)
    top = A[3]
    cost = max(1, top - i * (top // q)) if A[4] == 2 else rng.randint(1, top)
    print(u, v, cost)
