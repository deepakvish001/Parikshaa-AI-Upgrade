import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
n, kind = A[1], A[2]
names = set()
while len(names) < n:
    names.add("".join(rng.choice(string.ascii_lowercase) for _ in range(rng.randint(1, 8))))
names = sorted(names)
rng.shuffle(names)
if kind == "half":
    k = (n + 1) // 2
elif kind == "all":
    k = n
elif kind == "single":
    k = 1
else:
    k = rng.randint(1, n)
if kind == "equal":
    costs = [5] * n
else:
    hi = 1000 if kind in ("rich", "half") else 6
    costs = [rng.randint(0, hi) for _ in range(n)]
if kind in ("rich", "half"):
    budget = 15000
elif kind == "none":
    budget = 0
    costs = [c + 1 for c in costs]
elif kind == "equal":
    budget = 5 * k
else:
    budget = sum(rng.sample(costs, k))
print(n, k, budget)
for a, c in zip(names, costs):
    print(a, c)
