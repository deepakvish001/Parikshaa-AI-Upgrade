# Args: seed n m maxv mode. Prints one test: "n m", then sheet A (n sorted roll numbers), then
# sheet B (m sorted roll numbers).
# Size note: the statement allows n, m up to 10^5 and roll numbers up to 10^9, but 2 * 10^5
# numbers of 11 bytes would pass the 900 KB test cap. So the tests with n = m = 10^5 use
# maxv = 999 (at most 4 bytes per number), and the tests with roll numbers up to 10^9 use
# n + m up to 6 * 10^4.
# Modes:
#   random   - both sheets uniform in 1..maxv, then sorted (small maxv gives many repeats)
#   disjoint - sheet A has only odd numbers, sheet B only even numbers: nothing is common
#   same     - sheet B is a copy of sheet A (n = m): every lap is confirmed
#   subset   - sheet B is a random part of sheet A
#   blocks   - a few roll numbers, each repeated a different number of times on each sheet
#   ends     - sheet A is far below sheet B except 1 shared number at A's end and B's start
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "disjoint":
    odd = (maxv + 1) // 2
    even = max(1, maxv // 2)
    a = [2 * rng.randrange(odd) + 1 for _ in range(n)]
    b = [2 * rng.randrange(even) + 2 for _ in range(m)]
elif mode == "same":
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = list(a)
elif mode == "subset":
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = rng.sample(a, m)
elif mode == "blocks":
    vals = rng.sample(range(1, maxv + 1), min(maxv, 5))
    a = [rng.choice(vals) for _ in range(n)]
    b = [rng.choice(vals) for _ in range(m)]
elif mode == "ends":
    mid = maxv // 2
    a = [rng.randint(1, mid - 1) for _ in range(n - 1)] + [mid]
    b = [mid] + [rng.randint(mid + 1, maxv) for _ in range(m - 1)]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
    b = [rng.randint(1, maxv) for _ in range(m)]
a.sort()
b.sort()
print(n, m)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
