# Args: seed t nmin nmax [mode] [vmax]. Prints t routes; each has n in nmin..nmax stops
# (n h, then v[1..n], then next[1..n]) with values 1..vmax (default 10^6).
# Modes: random (default: shuffled route), straight (route 1, 2, ..., n), backward (route n, ..., 1),
#        small (shuffled route, values 1..3 so many repeat), mix (each route picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
vmax = int(args[5]) if len(args) > 5 else 1000000
rng = random.Random(seed)
MODES = ["random", "straight", "backward", "small"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    order = list(range(1, n + 1))
    if m == "backward":
        order.reverse()
    elif m != "straight":
        rng.shuffle(order)
    top = 3 if m == "small" else vmax
    v = [rng.randint(1, top) for _ in range(n)]
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {order[0]}")
    out.append(" ".join(map(str, v)))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
