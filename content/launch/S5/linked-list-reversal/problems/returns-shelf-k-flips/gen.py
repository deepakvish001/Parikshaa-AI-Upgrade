# Args: seed t nmin nmax [mode]. Prints t shelves (n k h, then next[]), each with n in nmin..nmax
# books in a random order and 1 <= k <= n.
# Modes: random (default: any k), exact (n is a multiple of k, k >= 2 when n >= 2), left (a short last group:
#        n % k != 0 when possible), whole (k = n), one (k = 1), two (k = 2), straight (the order is 1, 2, ..., n),
#        mix (each shelf picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "exact", "left", "whole", "one", "two", "straight"]


def pick_k(m, n):
    if m == "whole":
        return n
    if m == "one":
        return 1
    if m == "two":
        return min(2, n)
    if m == "exact":
        ds = [d for d in range(2, n + 1) if n % d == 0] or [1]
        return rng.choice(ds)
    if m == "left":
        ks = [d for d in range(2, n) if n % d != 0]
        return rng.choice(ks) if ks else rng.randint(1, n)
    return rng.randint(1, n)


out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    order = list(range(1, n + 1))
    if m != "straight":
        rng.shuffle(order)
    k = pick_k(m, n)
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {k} {order[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
