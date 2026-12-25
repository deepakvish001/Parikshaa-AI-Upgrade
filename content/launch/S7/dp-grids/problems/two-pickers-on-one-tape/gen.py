import random
import sys

# Args: seed n m low high hi
#   or: seed mode n m ... (anti modes):
#   late n m low high: small beans everywhere, two rich patches at the far corners at the end
#   column n m low high: one rich column that only one sister can use
#   nofit n m low high: the tape is longer than the field
#   fixed n m low high: the gap is fixed or nearly so, every square holds many beans
A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


if isinstance(A[1], str):
    mode, n, m, low, high = A[1:6]
    print(n, m, low, high)
    for i in range(n):
        if mode == "late":
            row = arr(m, 0, 9)
            if i >= n - 5:
                row[0] = row[-1] = 1000
            elif i < 10:
                row[m // 2 - 1] = row[m // 2 + 1] = 50
        elif mode == "column":
            row = arr(m, 0, 5)
            row[m // 3] = 1000
        else:
            row = arr(m, 900, 1000)
        print(*row)
    sys.exit()

n, m, low, high, hi = A[1], A[2], A[3], A[4], A[5]
print(n, m, low, high)
for i in range(n):
    print(*arr(m, 0, hi))
