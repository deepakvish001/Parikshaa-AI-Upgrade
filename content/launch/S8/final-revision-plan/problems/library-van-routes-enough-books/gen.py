import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])
# Args: id n m q hi days most [mode]. need is in 1..min(most*hi, 1e14).
# Modes: exact, same, grow (see below); "most" is not used by them.


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, m, q, hi, days, most = A[1], A[2], A[3], A[4], A[5], A[6]
mode = A[7] if len(A) > 7 else ""
print(n, m, q)
if mode == "":
    print(*arr(n, max(1, hi // 2), hi))
    for _ in range(m):
        print(rng.randint(1, n), rng.randint(1, n), rng.randint(1, days))
    for _ in range(q):
        print(rng.randint(1, n), rng.randint(1, min(most * hi, 10**14)))
else:
    books = [hi] * n if mode in ("exact", "same") else arr(n, max(1, hi // 2), hi)
    print(*books)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    if mode == "exact":
        # a chain that grows by one branch a day; every need is a total that really occurs
        for j in range(m):
            d = j % (n - 1)
            print(order[d], order[d + 1], d + 1)
        for _ in range(q):
            x = rng.randint(1, n)
            print(x, hi * rng.randint(1, n))
    elif mode == "same":
        # many routes inside groups that are already joined, and loops at one branch
        for j in range(m):
            a = rng.randrange(n // 100) * 100
            u = order[a + rng.randrange(100)]
            v = u if j % 10 == 0 else order[a + rng.randrange(100)]
            print(u, v, rng.randint(1, days))
        for _ in range(q):
            print(rng.randint(1, n), hi * rng.randint(2, 200))
    elif mode == "grow":
        # one group swallows single branches; all questions wait at its far end
        for j in range(min(m, n - 1)):
            print(order[j + 1], order[j], j + 1)
        for j in range(n - 1, m):
            print(order[0], order[1], days)
        total = sum(books)
        for i in range(q):
            print(order[i % 2], total - rng.randrange(1000))
