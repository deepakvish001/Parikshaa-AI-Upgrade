# Args: seed t mode. Prints one test: t, then for each card set a line with n and a line
# with the n numbers.
# Modes:
#   small   - n from 1 to 8, values from -6 to 6 (the brute checks it)
#   mix     - about 2 * 10^5 numbers in all over t sets, values up to 10^9 in size,
#             with a chosen number of odd values: 0, 1, 2, 3 or many
#   alleven - every value even and n >= 2 (the total is even, but the answer is NO)
#   neg     - every odd value negative; the number of odd values is even and >= 2
#   threeodd- exactly 3 odd values (2 or more odd cards, still NO)
#   one     - every set has n = 1
#   big     - values close to -10^9 and 10^9
#   maxn    - like mix, but values from -99 to 99, so that 2 * 10^5 cards fit in 1 MiB
# Modes with values up to 10^9 in size use at most 85000 cards in all (input under 1 MiB).
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
BUDGET = 200000 if mode == "maxn" else 85000
LIM = 10 ** 9


def even(lo, hi):
    x = rng.randint(lo, hi)
    return x if x % 2 == 0 else (x - 1 if x - 1 >= lo else x + 1)


def odd(lo, hi):
    x = rng.randint(lo, hi)
    return x if x % 2 != 0 else (x - 1 if x - 1 >= lo else x + 1)


def make(n, k, lo, hi, negodd=False):
    # n values, exactly k of them odd, in random places
    k = min(k, n)
    vals = []
    for _ in range(k):
        v = odd(lo, hi)
        if negodd:
            v = -abs(v)
        vals.append(v)
    vals += [even(lo, hi) for _ in range(n - k)]
    rng.shuffle(vals)
    return vals


sets = []
if mode == "small":
    for _ in range(t):
        n = rng.randint(1, 8)
        sets.append([rng.randint(-6, 6) for _ in range(n)])
else:
    each = max(1, BUDGET // t)
    for _ in range(t):
        if mode == "one":
            n = 1
        elif mode == "mix":
            n = rng.randint(1, each)
        elif mode == "maxn":
            n = each
        else:
            n = max(2 if mode != "threeodd" else 3, each)
        lo, hi = (-LIM, LIM) if mode != "big" else (LIM - 1000, LIM)
        if mode == "maxn":
            lo, hi = -99, 99
        if mode in ("mix", "maxn"):
            k = rng.choice([0, 1, 2, 3, rng.randint(0, n)])
            sets.append(make(n, k, lo, hi))
        elif mode == "alleven":
            sets.append(make(n, 0, lo, hi))
        elif mode == "neg":
            k = rng.randint(1, n // 2) * 2
            sets.append(make(n, k, lo, hi, negodd=True))
        elif mode == "threeodd":
            sets.append(make(n, 3, lo, hi))
        elif mode == "one":
            sets.append([rng.randint(-LIM, LIM)])
        else:  # big
            k = rng.choice([0, 1, 2, rng.randint(0, n)])
            v = make(n, k, lo, hi)
            sets.append([x if rng.random() < 0.5 else -x for x in v])
lines = [str(t)]
for a in sets:
    lines.append(str(len(a)))
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
