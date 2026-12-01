# Args: seed n m lo hi mode. Prints one test: "n m", then list A (n values), then list B (m values),
# each in non-decreasing order, every value in lo..hi.
# Size note: the statement allows n, m up to 10^5 and values up to 10^9 in size, but 2 * 10^5 values
# of 11 bytes would pass the 900 KB test cap. So the tests with n = m = 10^5 use values of at most
# 3 characters (lo..hi inside -99..999), and the tests with values up to 10^9 keep n + m <= 7 * 10^4.
# The "distinct" tests (every value different, the worst case for the slow idea) use 6-digit values
# and n + m <= 1.2 * 10^5.
# Modes:
#   random   - each list: uniform values in lo..hi, then sorted
#   distinct - n + m different values from lo..hi, dealt at random to A and B, each list sorted
#   disjoint - every value of A is below every value of B
#   same     - B is a copy of the start of A (m <= n), so B adds nothing new
#   heavy    - only about 5 different values, each repeated many times
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, lo, hi = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

if mode == "distinct":
    vals = rng.sample(range(lo, hi + 1), n + m)
    rng.shuffle(vals)
    a, b = sorted(vals[:n]), sorted(vals[n:])
elif mode == "disjoint":
    mid = (lo + hi) // 2
    a = sorted(rng.randint(lo, mid) for _ in range(n))
    b = sorted(rng.randint(mid + 1, hi) for _ in range(m))
elif mode == "same":
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    b = a[:m]
elif mode == "heavy":
    pool = sorted(rng.sample(range(lo, hi + 1), 5))
    a = sorted(rng.choice(pool) for _ in range(n))
    b = sorted(rng.choice(pool) for _ in range(m))
else:
    a = sorted(rng.randint(lo, hi) for _ in range(n))
    b = sorted(rng.randint(lo, hi) for _ in range(m))
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
