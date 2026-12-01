# Args: seed n maxv target mode. Prints one test: "n S", then the n daily sales a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and a[i] up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 99 (at most
# 3 bytes per value), and the tests with sales up to 10^9 use n up to 6 * 10^4.
# target:
#   a number - S is that number
#   all      - S is the total of every day (only the whole list reaches it, the answer is n)
#   over     - S is the total plus 1 (nothing reaches it, the answer is 0)
#   max      - S is the largest single day (the answer is 1)
#   lenL     - S is about L times the average day, so the answer is roughly L
# Modes:
#   random - every day uniform in 1..maxv
#   equal  - every day is maxv
#   spikes - small days 1..maxv/50 with a big day (maxv) on about 1 day in 40
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
target = args[3]
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "equal":
    a = [maxv] * n
elif mode == "spikes":
    a = [maxv if rng.random() < 0.025 else rng.randint(1, max(1, maxv // 50)) for _ in range(n)]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]

if target == "all":
    S = sum(a)
elif target == "over":
    S = sum(a) + 1
elif target == "max":
    S = max(a)
elif target.startswith("len"):
    S = max(1, int(target[3:]) * sum(a) // n)
else:
    S = int(target)
print(n, S)
print(" ".join(map(str, a)))
