import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
if kind == "fix":
    print((len(A) - 2) // 2)
    for i in range(2, len(A), 2):
        print(A[i], A[i + 1])
    t = 0
else:
    t = min(A[2], 3)
    print(t)
for i in range(t):
    if kind == "small":
        n = rng.randint(1, 8)
        k = rng.randint(1, 3)
    elif kind == "exact":
        n = rng.randint(1, 7)
        k = max(1, n - rng.randint(0, 1))
    elif kind == "even":
        n, k = 2 * rng.randint(1, 4), rng.randint(2, 3)
    elif kind == "over":
        n = rng.randint(1, 6)
        k = n + rng.randint(1, 3)
    elif kind == "mid":
        n, k = rng.randint(1000, 100000), rng.randint(2, 60)
    elif kind == "divs":
        n, k = rng.choice([735134400, 698377680, 551350800, 232792560]), 60 - rng.randint(0, 3)
    elif kind == "prime":
        n, k = rng.choice([999999937, 999999929, 1000000000, 536870912, 387420489]), rng.randint(40, 60)
    else:
        n, k = rng.randint(10**8, 10**9), rng.randint(1, 60)
    print(n, k)
