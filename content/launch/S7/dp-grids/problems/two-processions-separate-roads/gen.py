import random
import sys

# Args: seed n m hi
#   or: seed mode n m ... (anti modes):
#   fees n m: large fees everywhere, the best total is far below zero
#   snake n m: a rich winding path that the first route takes whole
#   line n m: a rich first row and last column that both processions want
#   gifts n m: large donations everywhere (also used for very thin towns)
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m = A[1:4]
    print(n, m)
    for i in range(n):
        if mode == "fees":
            row = arr(m, -10000, -5000)
        elif mode == "snake":
            row = [rng.randint(9000, 10000) if j in (i, i + 1) else rng.randint(0, 3000) for j in range(m)]
        elif mode == "line":
            row = [10000 if i == 0 or j == m - 1 else rng.randint(-100, 100) for j in range(m)]
        else:
            row = arr(m, 9000, 10000)
        print(*row)
    sys.exit()

n, m, hi = A[1], A[2], A[3]
print(n, m)
for i in range(n):
    print(*arr(m, -hi, hi))
