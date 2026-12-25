import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   strapbig : the best thing is too heavy for the bag but fits the strap
#   nostrap  : T = 0, so nothing can be tied
#   twice    : one light thing is worth far more than the rest, it counts once
#   keepin   : the most useful light thing belongs inside, another must be tied
#   nothing  : every thing is too heavy for bag and strap, the answer is 0
if isinstance(A[1], str):
    aim = A[1]
    n = 100
    if aim == "strapbig":
        W, T = 100, 5000
        rows = [(rng.randint(1, 100), rng.randint(1, 1000)) for _ in range(n - 1)] + [(4999, 1000000)]
    elif aim == "nostrap":
        W, T = 5000, 0
        rows = [(rng.randint(50, 400), rng.randint(1, 1000000)) for _ in range(n)]
    elif aim == "twice":
        W, T = 1000, 1000
        rows = [(rng.randint(300, 900), rng.randint(1, 100)) for _ in range(n - 1)] + [(10, 1000000)]
    elif aim == "keepin":
        W, T = 10, 100
        rows = [(10, 1000000), (100, 999999)]
        rows += [(rng.randint(101, 5000), rng.randint(1, 1000000)) for _ in range(n - 2)]
        rng.shuffle(rows)
    else:
        W, T = 20, 10
        rows = [(rng.randint(21, 5000), rng.randint(1, 1000000)) for _ in range(n)]
    print(len(rows), W, T)
    for row in rows:
        print(*row)
    sys.exit(0)

n, W, T, hi, big = A[1], A[2], A[3], A[4], A[5]
print(n, W, T)
for _ in range(n):
    print(rng.randint(1, hi), rng.randint(1, big))
