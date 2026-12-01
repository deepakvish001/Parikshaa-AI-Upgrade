# Args: seed t mode. Prints one input: t, then t lines "n a b" (1 <= n <= 10^9, 1 <= a < b <= 9).
# Modes:
#   small - n up to 3000 (the brute checks these)
#   first - n starts with the digit a or b, so the numbers that start like n matter
#   good  - n is itself a good number, or 1 more or 1 less than one
#   pow   - n is a power of 10 or 1 less, up to 10^9
#   big   - n close to 10^9 (9-digit good numbers count; int overflow shows)
#   random- n anywhere up to 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def pair():
    a = rng.randint(1, 8)
    return a, rng.randint(a + 1, 9)


def good(a, b, length):
    return int("".join(str(rng.choice((a, b))) for _ in range(length)))


rows = []
for _ in range(t):
    a, b = pair()
    if mode == "small":
        n = rng.randint(1, 3000)
    elif mode == "first":
        length = rng.randint(2, 9)
        f = rng.choice((a, b))
        n = int(str(f) + "".join(str(rng.randint(0, 9)) for _ in range(length - 1)))
    elif mode == "good":
        n = max(1, min(10**9, good(a, b, rng.randint(1, 9)) + rng.choice((-1, 0, 0, 1))))
    elif mode == "pow":
        k = rng.randint(1, 9)
        n = 10**k - rng.choice((0, 1))
    elif mode == "big":
        n = rng.randint(9 * 10**8, 10**9)
    else:
        n = rng.randint(1, 10 ** rng.randint(1, 9))
    rows.append(f"{n} {a} {b}")
print("\n".join([str(len(rows))] + rows))
