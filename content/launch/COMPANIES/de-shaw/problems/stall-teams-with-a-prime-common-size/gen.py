import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, k, kind = A[1], A[2], A[3]
if kind == "small":
    a = [rng.randint(1, 30) for i in range(n)]
elif kind == "even":
    a = [2 * rng.randint(1, 15) for i in range(n)]
elif kind == "powers":
    a = [rng.choice([1, 2, 4, 8, 16, 32, 3, 9, 27]) for i in range(n)]
elif kind == "same":
    v = rng.choice([1, 4, 7, 30, 97])
    a = [v] * n
elif kind == "tens":
    a = [rng.choice([10, 20, 30, 50, 70, 100, 110, 130]) for i in range(n)]
elif kind == "large":
    a = [rng.randint(1, 100000) for i in range(n)]
elif kind == "maxsame":
    a = [99991] * n
elif kind == "many":
    a = [rng.choice([60060, 30030, 90090, 2310, 4620, 9240]) for i in range(n)]
elif kind == "distinct":
    a = list(range(100000 - n + 1, 100001))
    rng.shuffle(a)
elif kind == "halves":
    a = [2 * rng.randint(1, 50000) for i in range(n)]
else:
    a = [rng.choice([2, 3, 5, 7, 11, 13, 6, 35]) for i in range(n)]
print(n, k)
print(*a)
