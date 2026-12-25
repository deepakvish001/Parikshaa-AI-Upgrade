import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

# Args: [seed, aim] builds a targeted anti test. aim is one of:
#   freecoal : no change charge and coal always cheaper, only the 2-day limit binds
#   triples  : coal is cheap for exactly three days at a time
#   bait     : the cheaper fuel flips every day by less than the change charge
#   dearwood : wood is dear, so coal pairs must be broken by one wood day well
#   payoff   : coal costs a little more today but far less on the next day
if isinstance(A[1], str):
    aim = A[1]
    n, S = 100000, 0
    if aim == "freecoal":
        w = [rng.randint(5001, 10000) for _ in range(n)]
        c = [rng.randint(1, 5000) for _ in range(n)]
    elif aim == "triples":
        S = 50
        w = [1000] * n
        c = [10 if i % 7 < 3 else 9000 for i in range(n)]
    elif aim == "bait":
        S = 10000
        w = [100 + i % 2 for i in range(n)]
        c = [101 - i % 2 for i in range(n)]
    elif aim == "dearwood":
        S = 7
        w = [rng.randint(9000, 10000) for _ in range(n)]
        c = [rng.randint(1, 30) for _ in range(n)]
    else:
        S = 100
        w = [500 if i % 2 == 0 else 10000 for i in range(n)]
        c = [501 + rng.randint(0, 50) if i % 2 == 0 else rng.randint(1, 20) for i in range(n)]
    print(n, S)
    print(*w)
    print(*c)
    sys.exit(0)


def arr(n, lo, hi):
    return [rng.randint(lo, hi) for _ in range(n)]


n, S, hi, mode = A[1], A[2], A[3], A[4]
print(n, S)
print(*arr(n, hi // 2 + 1 if mode else 1, hi))
print(*arr(n, 1, hi // 2 + 1 if mode else hi))
