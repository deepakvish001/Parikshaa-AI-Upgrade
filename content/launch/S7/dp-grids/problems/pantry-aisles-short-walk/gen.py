import random
import sys

# Args: seed n m k lo hi
#   or: seed mode n m ... (anti modes):
#   bounce n m k: every jar is rich, so the walk must go down and up, exactly k
#   forced n m k: all jars spoiled and k * m barely reaches the bottom
#   lure n m k: each aisle has one very rich shelf that pulls a greedy cook away
#   patch n m k: rich and spoiled blocks, so walking farther than k would pay
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m, k = A[1:5]
    print(n, m, k)
    for i in range(n):
        if mode == "bounce":
            row = arr(m, 9000, 10000)
        elif mode == "forced":
            row = arr(m, -10000, -9000)
        elif mode == "lure":
            row = [10000 if i == (j * 7919 + A[0]) % n else rng.randint(-50, 5) for j in range(m)]
        else:
            row = [rng.randint(5000, 10000) if (i // (k + 1) + j) % 2 else rng.randint(-10000, -5000) for j in range(m)]
        print(*row)
    sys.exit()

n, m, k, lo, hi = A[1], A[2], A[3], A[4], A[5]
print(n, m, k)
for i in range(n):
    print(*arr(m, lo, hi))
