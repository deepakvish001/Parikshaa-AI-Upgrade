import random
import sys

# Args: seed n m hi
#   or: seed mode n m ... (anti modes):
#   late n m: a huge toll that every route must enter, at the very end
#   peaks n m: cheap towns with a few huge tolls, the coupon changes the best route
#   lure n m: one cheap road across the middle that has a single huge toll on it
#   stair n m: one cheap winding path among dear towns
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m = A[1:4]
    print(n, m)
    for i in range(n):
        if mode == "late":
            row = arr(m, 0, 100)
            if i == n - 1:
                row[-1] = 1000000
        elif mode == "peaks":
            row = [1000000 if rng.random() < 0.3 else rng.randint(0, 5) for j in range(m)]
        elif mode == "lure":
            row = [1000] * m
            if i == n // 2:
                row = [1] * m
                row[m // 2] = 1000000
        else:
            row = [rng.randint(0, 2) if j - i in (0, 1) else rng.randint(900000, 1000000) for j in range(m)]
        print(*row)
    sys.exit()

n, m, hi = A[1], A[2], A[3]
print(n, m)
for i in range(n):
    print(*arr(m, 0, hi))
