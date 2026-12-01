# Args: seed t nlo nhi [mode]. Prints one test: t routes, each with n in nlo..nhi stops.
# The route from s visits L different stops. With a loop, the first mu stops are the tail and the
# last lam stops form the loop (the last route stop points back to route stop number mu).
# Modes: random (about 70% loops), loop, noloop, full (mu = 0: the start is on the loop),
#        self (lam = 1: a stop that points to itself), trap (mu >= 1, lam >= 2, the tail stop before the
#        entry has a smaller number than the closer, and stops off the route also point at the entry),
#        long (the route uses every stop and has a loop).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def make(n):
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    if mode == "long":
        L = n
    else:
        L = rng.randint(1, n)
    has_loop = mode in ("loop", "full", "self", "trap", "long") or (mode == "random" and rng.random() < 0.7)
    if mode == "trap" and L < 3:
        L = 3
    route = perm[:L]
    off = perm[L:]
    nxt = [0] * (n + 1)
    for a, b in zip(route, route[1:]):
        nxt[a] = b
    mu = -1
    if has_loop:
        if mode == "full":
            mu = 0
        elif mode == "self":
            mu = L - 1
        elif mode == "trap":
            mu = rng.randint(1, L - 2)
        else:
            mu = rng.randint(0, L - 1)
        if mode == "trap":
            before, closer = route[mu - 1], route[L - 1]
            if before > closer:
                # swap the two labels so the stop before the entry has the smaller number
                i, j = mu - 1, L - 1
                route[i], route[j] = route[j], route[i]
                nxt = [0] * (n + 1)
                for a, b in zip(route, route[1:]):
                    nxt[a] = b
        nxt[route[L - 1]] = route[mu]
    else:
        nxt[route[L - 1]] = 0
    for v in off:
        if mode == "trap" and has_loop and rng.random() < 0.5:
            nxt[v] = route[mu]
        else:
            nxt[v] = rng.randint(0, n)
    return route[0], nxt


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == "trap":
        n = max(n, 3)
    s, nxt = make(n)
    lines.append(f"{n} {s}")
    lines.append(" ".join(map(str, nxt[1:])))
print("\n".join(lines))
