# Args: seed t mode [maxv]. Prints one test.
# Modes: small (n in 1..maxv, default 1000), big (n within 10^6 of 10^18), digits (n with a random number of
# digits, 1 to 18, plus sometimes 10^18), all (n = 1, 2, ..., t in order).
# With big or digits keep t at most 5 * 10^4 so the input stays under 1 MiB.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "digits"
maxv = int(args[3]) if len(args) > 3 else 1000
rng = random.Random(seed)
TOP = 10**18
if mode == "small":
    ns = [rng.randint(1, maxv) for _ in range(t)]
elif mode == "big":
    ns = [TOP - rng.randint(0, 10**6) for _ in range(t)]
elif mode == "all":
    ns = list(range(1, t + 1))
else:
    ns = []
    for _ in range(t):
        d = rng.randint(1, 19)
        ns.append(TOP if d == 19 else rng.randint(10 ** (d - 1), 10**d - 1))
print(len(ns))
print("\n".join(map(str, ns)))
