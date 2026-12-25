# Args: seed n mode [T] [W]. Prints one test: n, then n lines "t w".
# Size note: the stated limits are n <= 10^5, t <= 10^4 and w <= 10^4. A test at all 3 limits would be
# about 1.2 MB, over the 900 KB input cap, so the tests with n = 10^5 use t and w with at most 3 digits,
# and the tests with 5-digit values stop at 7 * 10^4 bags.
# mode (t in 1..T, w in 0..W; T and W default to 10^4):
#   rand     - uniform t and w
#   max      - every bag t = T, w = W: the largest total
#   ties     - only a few different ratios (t = k * p, w = k * q for a few pairs p, q): many equal ratios
#   same     - every bag has the same ratio t / w: the order is 1, 2, ..., n
#   zero     - about a third of the bags have w = 0
#   allzero  - every w is 0: the total is 0 and the order is 1, 2, ..., n
#   trap     - short bags with few students and long bags with many (shortest-first is wrong;
#              integer division t / w ties many different ratios)
#   sorted   - random bags, given already in the best order
#   reverse  - random bags, given in the worst order
#   close    - ratios k / (k + 1) with k just below T: they differ only after many digits (catches
#              ratios kept in a 32-bit float or rounded before comparing)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
T = int(args[3]) if len(args) > 3 else 10**4
W = int(args[4]) if len(args) > 4 else 10**4
rng = random.Random(seed)


def rand_bag():
    return rng.randint(1, T), rng.randint(0, W)


if mode in ("rand", "sorted", "reverse"):
    bags = [rand_bag() for _ in range(n)]
    if mode != "rand":
        def key(b):
            return (b[0] / b[1]) if b[1] else float("inf")
        bags.sort(key=key, reverse=(mode == "reverse"))
elif mode == "max":
    bags = [(T, W)] * n
elif mode == "ties":
    pairs = []
    for _ in range(rng.randint(2, 4)):
        p, q = rng.randint(1, 9), rng.randint(1, 9)
        pairs.append((p, q))
    bags = []
    for _ in range(n):
        p, q = rng.choice(pairs)
        k = rng.randint(1, max(1, min(T // p, W // q)))
        bags.append((k * p, k * q))
elif mode == "same":
    p, q = rng.randint(1, 5), rng.randint(1, 5)
    bags = []
    for _ in range(n):
        k = rng.randint(1, max(1, min(T // p, W // q)))
        bags.append((k * p, k * q))
elif mode == "zero":
    bags = [(rng.randint(1, T), 0 if rng.random() < 0.33 else rng.randint(1, W)) for _ in range(n)]
elif mode == "allzero":
    bags = [(rng.randint(1, T), 0) for _ in range(n)]
elif mode == "trap":
    bags = []
    for _ in range(n):
        if rng.random() < 0.5:
            bags.append((rng.randint(1, max(1, T // 10)), rng.randint(0, max(1, W // 100))))
        else:
            bags.append((rng.randint(T // 2, T), rng.randint(W // 2, W)))
elif mode == "close":
    hi = max(2, min(T, W) - 1)
    lo = max(1, hi - 2000)
    bags = []
    for _ in range(n):
        k = rng.randint(lo, hi)
        bags.append((k, k + 1) if rng.random() < 0.5 else (k + 1, k))
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + "".join(f"{a} {b}\n" for a, b in bags))
