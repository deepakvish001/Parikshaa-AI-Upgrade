# Args: seed n maxd mode. Prints one test: n stays "a b" with 1 <= a < b <= maxd.
# Modes:
#   random   any stays
#   short    stays of 2 or 3 days (many need their own photo days)
#   nested   long stays around short ones
#   sameend  many stays end on the same few days (the tie order matters)
#   chain    stays that overlap by one day, like a chain
#   onion    long stays nested like an onion (the photo days sit far from every first day)
#   blocks   many separate small groups of stays with shared ends (every wrong greedy choice
#            adds up over the groups); needs maxd >= 10
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxd = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
ends = [rng.randint(2, maxd) for _ in range(4)]
out = []
for i in range(n):
    if mode == "blocks":
        base = 10 * ((i // 6) % (maxd // 10))
        a = base + rng.randint(1, 7)
        b = rng.randint(a + 1, base + 8)
    elif mode == "onion":
        a = 1 + i % max(1, maxd // 3)
        b = max(a + 1, maxd - i % max(1, maxd // 3))
    elif mode == "short":
        a = rng.randint(1, maxd - 1)
        b = min(maxd, a + rng.randint(1, 2))
    elif mode == "nested":
        mid = rng.randint(1, maxd - 1)
        w = rng.randint(1, max(1, maxd // 3))
        a, b = max(1, mid - w), min(maxd, mid + w)
        if a >= b:
            a, b = 1, maxd
    elif mode == "sameend":
        b = rng.choice(ends)
        a = rng.randint(max(1, b - max(1, maxd // 4)), b - 1)
    elif mode == "chain":
        step = max(1, maxd // max(1, n))
        a = min(maxd - 1, 1 + i * step)
        b = min(maxd, a + step + rng.randint(0, 1))
        if b <= a:
            b = a + 1
    else:
        a = rng.randint(1, maxd - 1)
        b = rng.randint(a + 1, min(maxd, a + max(1, maxd // 5)))
    out.append((a, b))
rng.shuffle(out)
print(n)
print("\n".join(f"{a} {b}" for a, b in out))
