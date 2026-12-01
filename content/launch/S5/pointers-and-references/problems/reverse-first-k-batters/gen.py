# Args: seed t nmin nmax [mode]. Prints t batting orders; each has n in nmin..nmax batters in a random order
# (n k h, then next[]) and a k with 1 <= k <= n.
# Modes: random (default: any k), whole (k = n), one (k = 1), short (k = 2 or 3 when possible),
#        straight (the order is 1, 2, ..., n), mix (each order picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "whole", "one", "short", "straight"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    order = list(range(1, n + 1))
    if m != "straight":
        rng.shuffle(order)
    if m == "whole":
        k = n
    elif m == "one":
        k = 1
    elif m == "short":
        k = min(n, rng.randint(2, 3))
    else:
        k = rng.randint(1, n)
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {k} {order[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
