# Args: seed t nlo nhi [mode]. Prints one test: t trails, each with n in nlo..nhi boards.
# The trail from s visits L different boards. With a loop, the first mu boards are the approach and the
# last lam boards form the loop (the last trail board points back to trail board number mu).
# Modes: random (about 70% loops), loop, noloop, full (mu = 0: the start is on the loop),
#        self (lam = 1: a board that points to itself), bigtail (mu much larger than lam, so the
#        slow/fast rounds are a large multiple of lam), long (the trail uses every board and has a loop).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def make(n):
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    if mode in ("long", "bigtail"):
        L = n
    else:
        L = rng.randint(1, n)
    has_loop = mode in ("loop", "full", "self", "bigtail", "long") or (mode == "random" and rng.random() < 0.7)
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
        elif mode == "bigtail":
            mu = L - rng.randint(1, max(1, min(L, 1 + L // 20)))
        else:
            mu = rng.randint(0, L - 1)
        nxt[route[L - 1]] = route[mu]
    else:
        nxt[route[L - 1]] = 0
    for v in off:
        nxt[v] = rng.randint(0, n)
    return route[0], nxt


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    s, nxt = make(n)
    lines.append(f"{n} {s}")
    lines.append(" ".join(map(str, nxt[1:])))
print("\n".join(lines))
