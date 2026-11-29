# Args: seed n mode. Prints one test.
# Modes:
#   small    - values in -5..5: long runs and many ties (brute can check it)
#   random   - values anywhere in -10^9..10^9, mostly distinct (keep n <= 70000: values reach 11 characters)
#   mid      - values in 0..999999: short numbers, so n can be 10^5 and the input stays under 1 MiB
#   big      - 40 values near -10^9 or 10^9, repeated: equal values above 127 (breaks == on Integer)
#   ties     - n / k values, each exactly k times, shuffled: the answer is the smallest of them
#   distinct - all values different: every count is 1, the answer is the smallest value
#   cache    - values around the Integer cache border -129..-127 and 126..129
#   same     - every value is 999999: the largest possible count, n
import random
import sys

X = 10 ** 9
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    vals = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "mid":
    vals = [rng.randint(0, 999999) for _ in range(n)]
elif mode == "big":
    pool = [rng.randint(X - 5000, X) if rng.random() < 0.5 else rng.randint(-X, -X + 5000) for _ in range(40)]
    vals = [rng.choice(pool) for _ in range(n)]
elif mode == "ties":
    k = max(1, n // 50)
    pool = rng.sample(range(-X, X + 1), n // k)
    vals = [v for v in pool for _ in range(k)]
    vals += [min(pool)] * (n - len(vals))   # n not a multiple of k: the smallest value gets the extra copies
    rng.shuffle(vals)
elif mode == "distinct":
    vals = rng.sample(range(-X, X + 1), n)
elif mode == "same":
    vals = [999999] * n
elif mode == "cache":
    vals = [rng.choice([-129, -128, -127, 126, 127, 128, 129]) for _ in range(n)]
else:
    vals = [rng.randint(-X, X) for _ in range(n)]
print(n)
print(" ".join(map(str, vals)))
