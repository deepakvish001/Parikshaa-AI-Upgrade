import random
import sys

# Args: seed n m cap lo hi
#   or: seed mode n m ... (anti modes):
#   spill n m cap: big earnings above a small wallet, then long stretches of costs
#   wall n m cap: one anti-diagonal costs more than a full wallet, so the answer is -1
#   full n m cap: every town of one anti-diagonal costs exactly a full wallet
#   lure n m cap: the first row earns a lot and then ends in costs the wallet cannot hold
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m, cap = A[1:5]
    print(n, m, cap)
    mid = (n + m - 2) // 2
    for i in range(n):
        if mode == "spill":
            row = [rng.randint(5000, 10000) if (i + j) % 9 == 0 else rng.randint(-900, -100) for j in range(m)]
        elif mode == "wall":
            row = [-(cap + 1) if i + j == mid else rng.randint(-2, 2) for j in range(m)]
        elif mode == "full":
            row = [-cap if i + j == mid else rng.randint(0, 3) for j in range(m)]
        else:
            if i == 0:
                row = [10000] * (m - 1) + [-10000]
            elif i < n - 1:
                row = [-rng.randint(1, 3) if j == 0 else -10000 for j in range(m)]
            else:
                row = [-rng.randint(1, 3) for j in range(m)]
        print(*row)
    sys.exit()

n, m, cap, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(n, m, cap)
for i in range(n):
    print(*arr(m, lo, hi))
