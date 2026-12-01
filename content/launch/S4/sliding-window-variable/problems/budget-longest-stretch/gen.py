# Args: seed n maxv budget mode. Prints one test: "n S", then the n daily costs c[1..n].
# Size note: the statement allows n up to 2 * 10^5 and c[i] up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 99 (at most
# 3 bytes per value), and the tests with costs up to 10^9 use n up to 6 * 10^4.
# budget:
#   a number  - S is that number
#   all       - S is the total of every day (the whole list fits, the answer is n)
#   below     - S is the smallest cost minus 1 (no day fits, the answer is 0; needs costs >= 1)
#   lenL      - S is about L times the average cost, so the best stretch is roughly L days long
# Modes:
#   random  - every cost uniform in 0..maxv
#   pos     - every cost in 1..maxv
#   zeros   - about half the days cost 0, the rest 1..maxv
#   equal   - every cost is maxv
#   spikes  - small costs 0..maxv/50 with a big cost (maxv) on about 1 day in 40
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
budget = args[3]
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "pos":
    c = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "zeros":
    c = [0 if rng.random() < 0.5 else rng.randint(1, maxv) for _ in range(n)]
elif mode == "equal":
    c = [maxv] * n
elif mode == "spikes":
    c = [maxv if rng.random() < 0.025 else rng.randint(0, max(1, maxv // 50)) for _ in range(n)]
else:
    c = [rng.randint(0, maxv) for _ in range(n)]

if budget == "all":
    S = sum(c)
elif budget == "below":
    S = min(c) - 1
elif budget.startswith("len"):
    S = int(budget[3:]) * sum(c) // n
else:
    S = int(budget)
print(n, S)
print(" ".join(map(str, c)))
