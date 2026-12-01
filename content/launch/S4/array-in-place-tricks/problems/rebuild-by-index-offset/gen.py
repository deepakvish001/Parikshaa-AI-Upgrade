# Args: seed n mode. Prints one test: n, then the seat chart a[0..n-1], a permutation of 0..n-1.
# The largest test (n = 10^5, values up to 99999) is about 590 KB of input and the same size of output.
# mode (the chart):
#   rand   - a random permutation
#   ident  - a[i] = i: nobody moves
#   rev    - a[i] = n - 1 - i: the row is turned around
#   rot    - a[i] = (i + k) % n for a random k in 1..n-1
#   down   - a[i] = (i - 1) % n: every student moves 1 seat left, so a[i] < i almost everywhere
#            (each a[a[i]] is read after it was already changed: catches a missing % n)
#   cycle  - 1 random cycle through all n seats
#   swaps  - students swap in random pairs (an odd one out stays): after 2 weeks all are back
#   few    - nobody moves except a few random pairs that swap
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)

if mode == "rand":
    a = list(range(n))
    rng.shuffle(a)
elif mode == "ident":
    a = list(range(n))
elif mode == "rev":
    a = [n - 1 - i for i in range(n)]
elif mode == "rot":
    k = rng.randint(1, n - 1) if n > 1 else 0
    a = [(i + k) % n for i in range(n)]
elif mode == "down":
    a = [(i - 1) % n for i in range(n)]
elif mode == "cycle":
    order = list(range(n))
    rng.shuffle(order)
    a = [0] * n
    for j in range(n):
        a[order[j]] = order[(j + 1) % n]
elif mode in ("swaps", "few"):
    a = list(range(n))
    order = list(range(n))
    rng.shuffle(order)
    pairs = n // 2 if mode == "swaps" else min(n // 2, rng.randint(1, 3))
    for j in range(pairs):
        x, y = order[2 * j], order[2 * j + 1]
        a[x], a[y] = y, x
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
