# Args: seed n maxv mode. Prints one test: "n", then the n jersey numbers a[1..n].
# Size note: the statement allows n up to 2 * 10^5 and numbers up to 10^9, but 2 * 10^5 values of
# 11 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv <= 999 (at most
# 4 bytes per value), and the tests with numbers up to 10^9 use n up to 6 * 10^4.
# Modes:
#   random   - every number uniform in 1..maxv
#   same     - every number is the same (the answer is n * (n - 1) / 2, above 2^31 for large n)
#   distinct - n different numbers from 1..maxv (maxv >= n), shuffled: the answer is 0
#   few      - only 1 to 3 different numbers, so every group is huge
#   skew     - half the numbers are 1 value, the rest uniform in 1..maxv
#   pairs    - every number appears exactly 2 times (1 extra single when n is odd): the answer is n // 2
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "same":
    a = [rng.randint(1, maxv)] * n
elif mode == "distinct":
    a = rng.sample(range(1, maxv + 1), n)
elif mode == "few":
    pool = [rng.randint(1, maxv) for _ in range(rng.randint(1, 3))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "skew":
    v = rng.randint(1, maxv)
    a = [v if rng.random() < 0.5 else rng.randint(1, maxv) for _ in range(n)]
elif mode == "pairs":
    vals = rng.sample(range(1, maxv + 1), n // 2 + n % 2)
    a = vals[:n // 2] * 2 + vals[n // 2:]  # an odd n gets 1 extra number that appears once
    rng.shuffle(a)
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
