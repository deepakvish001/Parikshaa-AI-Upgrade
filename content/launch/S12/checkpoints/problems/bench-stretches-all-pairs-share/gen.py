import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, kind = A[1], A[2]
if kind == "small":
    c = [rng.randint(1, 30) for _ in range(n)]
elif kind == "tri":
    c = [rng.choice([6, 10, 15, 6, 10, 15, 30, 7]) for _ in range(n)]
elif kind == "even":
    c = [2 * rng.randint(1, 50000) for _ in range(n)]
    if n < 100:
        for _ in range(rng.randint(0, 2)):
            c[rng.randrange(n)] = rng.choice([1, 9, 25, 7])
elif kind == "same":
    c = [30030 if rng.random() < 0.5 else 60060 for _ in range(n)]
elif kind == "ones":
    c = [rng.choice([1, 1, 2, 4, 3]) for _ in range(n)]
elif kind == "rich":
    c = [rng.choice([30030, 39270, 43890, 46410, 62790, 72930, 90090]) for _ in range(n)]
elif kind == "breaks":
    c = [2 * rng.randint(1, 50000) for _ in range(n)]
    for i in range(0, n, 997):
        c[i] = 99991
else:
    c = [rng.randint(1, 100000) for _ in range(n)]
print(n)
print(*c)
