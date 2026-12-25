import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
picked = [(int(A[i]), int(A[i + 1])) for i in range(2, len(A), 2)]
small = [(1, 5), (2, 2), (2, 4), (3, 3), (4, 2), (4, 4), (5, 5), (6, 2), (6, 3), (6, 4), (6, 6), (7, 3), (8, 2), (8, 4), (9, 3), (10, 2), (12, 2), (1, 1), (8, 1), (4, 6), (3, 6), (2, 6), (5, 3), (7, 2)]
rich = [735134400, 698377680, 551350800, 612612000, 864864000, 1000000000, 536870912, 387420489, 223092870]
primes = [999999937, 999999929, 2, 3, 31607, 998244353]
if kind == "pick":
    cases = picked
elif kind == "small":
    cases = [rng.choice(small) for _ in range(rng.randint(1, 4))]
elif kind == "one":
    cases = [(rng.randint(1, 8), 2), (rng.randint(1, 6), 3), (rng.randint(1, 5), rng.randint(1, 6))]
elif kind == "shared":
    k = rng.choice([2, 3, 4, 6])
    cases = [(k * rng.randint(1, 2 if k < 4 else 1), k) for _ in range(3)]
elif kind == "random":
    cases = [(rng.randint(1, 10 ** 9), rng.randint(1, 10 ** 9)) for _ in range(50)]
elif kind == "rich":
    cases = [(rng.choice(rich), rng.choice([2, 6, 12, 720720, 735134400, 10 ** 9, 10 ** 9 - 1])) for _ in range(50)]
elif kind == "same":
    cases = [(x, x) for x in (rng.choice(rich) for _ in range(50))]
elif kind == "primes":
    cases = [(rng.choice(primes), rng.choice(primes + [10 ** 9, 1, 999999937 - 1])) for _ in range(50)]
elif kind == "square":
    cases = [(p * p, p * rng.randint(1, 20)) for p in (rng.choice([31607, 31601, 31583, 29989, 10007]) for _ in range(50))]
else:
    cases = [(10 ** 9 - i, 10 ** 9 - rng.randint(0, 3)) for i in range(50)]
print(len(cases))
for n, k in cases:
    print(n, k)
