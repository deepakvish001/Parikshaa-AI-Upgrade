# Args: seed n m mode. Prints one test: n card values, then m budgets in arrival order.
# Modes:
#   random - values and budgets anywhere in 1..10^6
#   dup    - only 4 different card values with many copies (erase(value) loses copies)
#   small  - values 1..15 and budgets 1..18 (the brute checks these)
#   tight  - budgets are card values, or 1 above or below one (lower_bound without a step back fails)
#   scarce - many more customers than cards, so the counter runs out and -1 is common
#   low    - most budgets are below most cards
#   anti   - all cards different, every budget 10^6 (a full scan per customer is slow)
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
M = 10**6
if mode == "dup":
    kinds = rng.sample(range(1, M + 1), 4)
    cards = [rng.choice(kinds) for _ in range(n)]
elif mode == "small":
    cards = [rng.randint(1, 15) for _ in range(n)]
elif mode == "anti":
    cards = rng.sample(range(1, M + 1), n)
elif mode == "low":
    cards = [rng.randint(M // 2, M) for _ in range(n)]
else:
    cards = [rng.randint(1, M) for _ in range(n)]
budgets = []
for _ in range(m):
    if mode == "anti":
        b = M
    elif mode == "small":
        b = rng.randint(1, 18)
    elif mode in ("tight", "dup"):
        b = min(M, max(1, rng.choice(cards) + rng.choice((-1, 0, 0, 1))))
    elif mode == "scarce":
        b = rng.randint(M // 2, M)
    elif mode == "low":
        b = rng.randint(1, M) if rng.random() < 0.2 else rng.randint(1, M // 2 + 1000)
    else:
        b = rng.randint(1, M)
    budgets.append(b)
print(n, m)
print(" ".join(map(str, cards)))
print(" ".join(map(str, budgets)))
