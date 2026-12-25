import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

k, total, kind = A[1], A[2], A[3]
chains = [[] for _ in range(k)]
for i in range(total):
    pin = rng.randint(100000, 999999)
    where = rng.randrange(k)
    if kind == "few":
        pin = rng.randint(100000, 100003)
    elif kind == "equal":
        pin = 560001
    elif kind == "even":
        where = i % k
    elif kind == "one":
        where = 0
    elif kind == "last":
        where = k - 1
    elif kind == "blocks":
        where = i * k // total
        pin = 100000 + i
    elif kind == "reverse":
        where = k - 1 - i * k // total
        pin = 100000 + i
    elif kind == "turns":
        where = i % k
        pin = 100000 + i
    chains[where].append(pin)
print(k)
for chain in chains:
    print(len(chain), *sorted(chain))
