import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   equal  : only three widths, so pots of the same width must stack
#   rising : widths mostly increase, so little can be stacked
#   exact  : the best load weighs exactly the limit W
#   heavy  : every pot is heavier than W, the answer is 0
#   trap   : the best price per kilogram pot blocks a better full load
#   early  : the best stack ends long before the last pot
if isinstance(A[1], str):
    aim = A[1]
    n, W = 200, 200
    if aim == "equal":
        rows = [(rng.randint(1, 3), rng.randint(1, 12), rng.randint(500000, 1000000)) for _ in range(n)]
    elif aim == "rising":
        rows = [(1000 + i // 2, rng.randint(1, 8), rng.randint(1, 1000000)) for i in range(n)]
    elif aim == "exact":
        rows = [(10**9 - i // 4, 40, rng.randint(900000, 1000000)) for i in range(n)]
    elif aim == "heavy":
        W = 7
        rows = [(rng.randint(1, 10**9), rng.randint(8, 200), rng.randint(1, 10**6)) for _ in range(n)]
    elif aim == "trap":
        rows = [(500, 101, 600000)] + [(500, 100, 500000) for _ in range(2)]
        rows += [(rng.randint(1, 400), rng.randint(150, 200), rng.randint(1, 1000)) for _ in range(n - 3)]
    else:
        rows = [(10**9 - i, 20, 1000000) for i in range(10)]
        rows += [(rng.randint(1, 10**8), rng.randint(150, 200), rng.randint(1, 100)) for _ in range(n - 10)]
    print(len(rows), W)
    for row in rows:
        print(*row)
    sys.exit(0)


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, W, widths, weight, price, shape = A[1], A[2], A[3], A[4], A[5], A[6]
print(n, W)
d = arr(n, 1, widths)
if shape == 1:
    d.sort(reverse=True)
if shape == 2:
    d.sort()
for x in d:
    print(x, rng.randint(1, weight), rng.randint(1, price))
