# Args: seed t nmin nmax [mode]. Prints t bulb strings (n k h, then next[]), each with n in nmin..nmax bulbs in
# a random order and 1 <= k <= n.
# Modes: random (default: any k), exact (n is a multiple of k), shortflip (the last group is short, has 2 or more
#        bulbs and falls on a flip turn), shortkeep (the last group is short and falls on a keep turn),
#        deep (k is 1, 2 or 3, so there are very many groups),
#        one (k = 1), whole (k = n), half (k is about n / 2), mix (each string picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "exact", "shortflip", "shortkeep", "one", "whole", "half"]


def shaped(want_q_even):
    # n = q * k + r with 2 <= r < k, q even (flip turn) or odd (keep turn), nmin <= n <= nmax.
    for _ in range(200):
        k = rng.randint(3, max(3, min(nmax, 60)))
        q = rng.randint(1, max(1, nmax // k))
        if (q % 2 == 0) != want_q_even:
            q += 1
        r = rng.randint(2, k - 1)
        n = q * k + r
        if nmin <= n <= nmax:
            return n, k
    n = rng.randint(nmin, nmax)
    return n, rng.randint(1, n)


out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    if m == "shortflip":
        n, k = shaped(True)
    elif m == "shortkeep":
        n, k = shaped(False)
    else:
        n = rng.randint(nmin, nmax)
        if m == "exact":
            k = rng.choice([d for d in range(1, n + 1) if n % d == 0])
        elif m == "deep":
            k = min(n, rng.randint(1, 3))
        elif m == "one":
            k = 1
        elif m == "whole":
            k = n
        elif m == "half":
            k = max(1, (n + 1) // 2 + rng.randint(-2, 2))
            k = min(k, n)
        else:
            k = rng.randint(1, n)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {k} {order[0]}")
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
