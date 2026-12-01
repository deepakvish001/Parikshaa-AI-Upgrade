# Args: seed n lo span mode. Prints one test: n, then the n ticket numbers, all inside lo..lo+span-1.
# The smallest ticket is lo and the largest is lo + span - 1 (when n >= 2), so the series is exactly
# that range and the missing numbers are the values of the range that no ticket has.
# Size note: the statement allows n up to 2 * 10^5 and tickets up to 10^9, but 2 * 10^5 tickets of
# 11 bytes would pass the 900 KB cap, and so would 10^5 missing numbers of 11 bytes. So the tests with
# n = 2 * 10^5 use tickets of at most 3 digits, the test with 10^5 missing numbers uses tickets of at
# most 6 digits, and the tests with tickets near 10^9 keep n and the missing count at most 6 * 10^4.
# The caller keeps the missing count at most 10^5 (span - distinct tickets).
# Modes:
#   random - both ends, then n - 2 tickets uniform in the range (repeats likely)
#   full   - every number of the range at least once, then repeats, shuffled (answer NONE)
#   drop   - every number of the range, but each inside number is dropped with chance 1/2
#   onegap - every number of the range except 1 inside number
#   dup    - only 3 distinct tickets (both ends and 1 inside), repeated to n
#   ends   - only the 2 ends, repeated to n (everything inside is missing)
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, span = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
hi = lo + span - 1

if n == 1 or span == 1:
    a = [lo] * n
elif mode == "full":
    a = list(range(lo, hi + 1)) + [rng.randint(lo, hi) for _ in range(n - span)]
elif mode == "drop":
    base = [lo] + [x for x in range(lo + 1, hi) if rng.random() < 0.5] + [hi]
    a = base + [rng.choice(base) for _ in range(n - len(base))]
elif mode == "onegap":
    gone = rng.randint(lo + 1, hi - 1)
    base = [x for x in range(lo, hi + 1) if x != gone]
    a = base + [rng.choice(base) for _ in range(n - len(base))]
elif mode == "dup":
    mid = rng.randint(lo, hi)
    a = [lo, hi] + [rng.choice((lo, mid, hi)) for _ in range(n - 2)]
elif mode == "ends":
    a = [lo, hi] + [rng.choice((lo, hi)) for _ in range(n - 2)]
else:
    a = [lo, hi] + [rng.randint(lo, hi) for _ in range(n - 2)]
assert len(a) == n
rng.shuffle(a)
print(n)
print(" ".join(map(str, a)))
