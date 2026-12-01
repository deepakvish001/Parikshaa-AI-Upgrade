# Args: seed k t pmax dmax nmax [mode]. Prints one test: k plans "price days" with
# price in 1..pmax and days in 1..dmax, then t queries "budget need" with need in 1..nmax.
# Modes: random (default, budget random), tight (budget equal to the cost of some plan, or one
#        less), none (budgets too small for every plan), big (prices, days and needs near 10^9),
#        ratio (one long plan with the best days per rupee, short plans with a worse ratio).
import random
import sys

args = sys.stdin.readline().split()
seed, k, t, pmax, dmax, nmax = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
LIMIT = 10**9


def ceil_div(a, b):
    return (a + b - 1) // b


plans = []
for p in range(k):
    if mode == "big":
        plans.append((rng.randint(max(1, pmax - 1000), pmax), rng.randint(1, dmax)))
    elif mode == "ratio" and p == 0:
        plans.append((pmax, dmax))
    elif mode == "ratio":
        d = rng.randint(1, 3)
        low = d * pmax // dmax + 1  # a worse days-per-rupee ratio than the long plan
        plans.append((rng.randint(low, 2 * low), d))
    else:
        plans.append((rng.randint(1, pmax), rng.randint(1, dmax)))
lines = [f"{k} {t}"] + [f"{a} {b}" for a, b in plans]
for _ in range(t):
    if mode == "big":
        need = rng.randint(max(1, nmax - 1000), nmax)
    else:
        need = rng.randint(1, nmax)
    costs = [ceil_div(need, d) * pr for pr, d in plans]
    if mode == "tight":
        budget = rng.choice(costs) - rng.choice([0, 0, 1])
    elif mode == "none":
        budget = min(costs) - 1
    elif mode == "ratio":
        budget = rng.choice([min(costs), LIMIT])
    else:
        budget = rng.randint(1, min(LIMIT, 2 * max(costs)))
    budget = max(1, min(LIMIT, budget))
    lines.append(f"{budget} {need}")
print("\n".join(lines))
