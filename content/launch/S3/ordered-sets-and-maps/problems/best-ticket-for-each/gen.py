# Args: seed n m mode [k]. Prints one test.
# Modes:
#   random  - prices from 1..k (default 10^5), seats and family sizes from 1..20
#   ties    - only k different prices (default 3): many rooms share a price, so the smallest
#             number must win, and many families have the same size
#   small   - the priciest rooms sleep few people: the room just below a budget is often too
#             small, but a cheaper, bigger room fits (breaks "check only the room found")
#   big     - prices and budgets near 10^9, seats up to 1000
#   scarce  - few rooms, many families: most answers are -1
#   same    - every family has the same size, so families are served in input order
#   wide    - seats and sizes from 1..1000, prices from 1..k (default 10^5)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
k = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
B = 10**9
rooms, fams = [], []
if mode == "ties":
    k = k or 3
    prices = rng.sample(range(100, 1000), k)
    rooms = [(rng.choice(prices), rng.randint(1, 6)) for _ in range(n)]
    fams = [(rng.choice(prices) + rng.randint(0, 50), rng.randint(1, 6)) for _ in range(m)]
elif mode == "small":
    k = k or 10**5
    for _ in range(n):
        pr = rng.randint(1, k)
        seats = max(1, 20 - pr * 20 // (k + 1) + rng.randint(-2, 2))
        rooms.append((pr, min(20, seats)))
    fams = [(rng.randint(1, k), rng.randint(1, 20)) for _ in range(m)]
elif mode == "big":
    k = k or 10**6
    rooms = [(B - rng.randint(0, k), rng.randint(1, 1000)) for _ in range(n)]
    fams = [(B - rng.randint(0, k), rng.randint(1, 1000)) for _ in range(m)]
elif mode == "scarce":
    k = k or 1000
    rooms = [(rng.randint(1, k), rng.randint(1, 10)) for _ in range(n)]
    fams = [(rng.randint(1, k), rng.randint(1, 10)) for _ in range(m)]
elif mode == "same":
    k = k or 10**5
    size = rng.randint(1, 5)
    rooms = [(rng.randint(1, k), rng.randint(1, 10)) for _ in range(n)]
    fams = [(rng.randint(1, k), size) for _ in range(m)]
elif mode == "wide":
    k = k or 10**5
    rooms = [(rng.randint(1, k), rng.randint(1, 1000)) for _ in range(n)]
    fams = [(rng.randint(1, k), rng.randint(1, 1000)) for _ in range(m)]
else:
    k = k or 10**5
    rooms = [(rng.randint(1, k), rng.randint(1, 20)) for _ in range(n)]
    fams = [(rng.randint(1, k), rng.randint(1, 20)) for _ in range(m)]
lines = [f"{n} {m}"]
lines += [f"{a} {b}" for a, b in rooms]
lines += [f"{a} {b}" for a, b in fams]
print("\n".join(lines))
