# Args: seed n m mode. Prints one test: n, the n scores of branch A (sorted), m, the m
# scores of branch B (sorted). An empty list is an empty line.
# Modes:
#   small    - scores from -5 to 5: many repeats inside a list and across lists
#   random   - scores anywhere in -10^9..10^9
#   repeats  - scores from a pool of a few values, so both lists share most of them
#   below    - every score of A is below every score of B (B is 1 long tail)
#   above    - every score of A is above every score of B
#   short    - A is cut to its first 3 scores, B keeps all m: a long tail of B
#   same     - every score in both lists is the same value
#   extreme  - only -10^9 and 10^9
# n or m may be 0 (an empty list); n + m must be at least 1.
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
V = 10**9


def draw(count, lo, hi):
    return sorted(rng.randint(lo, hi) for _ in range(count))


if mode == "small":
    a, b = draw(n, -5, 5), draw(m, -5, 5)
elif mode == "repeats":
    pool = [rng.randint(-V, V) for _ in range(5)]
    a = sorted(rng.choice(pool) for _ in range(n))
    b = sorted(rng.choice(pool) for _ in range(m))
elif mode == "below":
    cut = rng.randint(-V // 2, V // 2)
    a, b = draw(n, -V, cut), draw(m, cut, V)
elif mode == "above":
    cut = rng.randint(-V // 2, V // 2)
    a, b = draw(n, cut + 1, V), draw(m, -V, cut)
elif mode == "short":
    a, b = draw(min(n, 3), -V, -V + 10), draw(m, -V, V)
elif mode == "same":
    x = rng.randint(-V, V)
    a, b = [x] * n, [x] * m
elif mode == "extreme":
    a = sorted(rng.choice([-V, V]) for _ in range(n))
    b = sorted(rng.choice([-V, V]) for _ in range(m))
else:
    a, b = draw(n, -V, V), draw(m, -V, V)
print(len(a))
print(" ".join(map(str, a)))
print(len(b))
print(" ".join(map(str, b)))
