import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
special = [735134400, 999999937, 2**29, 1000000000, 999999999, 223092870, 387420489, 999950884, 698377680, 999999996]
cases = []
if kind == "small":
    for _ in range(rng.randint(1, 6)):
        k = rng.randint(1, 4)
        n = rng.randint(3, {1: 10, 2: 14, 3: 11, 4: 8}[k])
        cases.append((n, k))
elif kind == "square":
    for _ in range(4):
        cases.append((rng.choice([4, 9, 16]), rng.randint(2, 3 if rng.random() < 0.5 else 2)))
elif kind == "random":
    cases = [(rng.randint(3, 10**9), rng.randint(1, 10**9)) for _ in range(100)]
elif kind == "special":
    cases = [(rng.choice(special), rng.randint(1, 10**9)) for _ in range(100)]
elif kind == "tiny":
    cases = [(rng.choice(special), rng.choice([1, 2, 3])) for _ in range(100)]
elif kind == "composite":
    cases = [(735134400 - 2 * rng.randint(0, 0), 10**9 - i) for i in range(100)]
elif kind == "prime":
    cases = [(999999937, rng.randint(10**8, 10**9)) for _ in range(100)]
elif kind == "one":
    cases = [(A[2], A[3])]
else:
    cases = [(10**9 - i, 10**9 - i) for i in range(100)]
print(len(cases))
for n, k in cases:
    print(n, k)
