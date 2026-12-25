import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, m, kind = A[1], A[2], A[3]
big = 10**9
if kind == "small":
    crates = [(rng.randint(1, 5), rng.randint(1, 5)) for _ in range(n)]
    buyers = [(rng.randint(1, 5), rng.randint(1, 5)) for _ in range(m)]
elif kind == "cross":
    crates = [(x, x) for x in (rng.randint(1, 6) for _ in range(n))]
    buyers = [(rng.randint(1, 4), rng.randint(2, 6)) for _ in range(m)]
elif kind == "same":
    crates = [(3, rng.randint(1, 2)) for _ in range(n)]
    buyers = [(rng.randint(2, 4), rng.randint(1, 2)) for _ in range(m)]
elif kind == "random":
    crates = [(rng.randint(1, big), rng.randint(1, big)) for _ in range(n)]
    buyers = [(rng.randint(1, big), rng.randint(1, big)) for _ in range(m)]
elif kind == "all":
    crates = [(big, rng.randint(1, 100)) for _ in range(n)]
    buyers = [(rng.randint(1, big), big) for _ in range(m)]
elif kind == "none":
    crates = [(rng.randint(1, 100), rng.randint(200, 300)) for _ in range(n)]
    buyers = [(rng.randint(1, 100), rng.randint(1, 199)) for _ in range(m)]
elif kind == "chain":
    crates = [(i + 1, i + 1) for i in range(n)]
    buyers = [(j + 1, j + 1) for j in range(m)]
    rng.shuffle(crates)
    rng.shuffle(buyers)
else:
    crates = [(rng.randint(500, 1000), rng.randint(1, big)) for _ in range(n)]
    buyers = [(rng.randint(1, 600), rng.randint(big // 2, big)) for _ in range(m)]
print(n, m)
for x, y in crates:
    print(x, y)
for x, y in buyers:
    print(x, y)
