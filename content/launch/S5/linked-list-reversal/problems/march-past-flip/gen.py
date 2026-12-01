# Args: seed t nmin nmax [mode]. Prints t lines of students; each has n in nmin..nmax students
# (n h l r, then v[1..n], then next[1..n]) with placard numbers 1..10^6.
# Modes: random (default: any 1 <= l <= r <= n), whole (l = 1, r = n), front (l = 1), back (r = n),
#        single (l = r), straight (route 1..n, any l, r), small (values 1..3), mix (each list picks a mode).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "whole", "front", "back", "single", "straight", "small"]

out = [str(t)]
for _ in range(t):
    m = rng.choice(MODES) if mode == "mix" else mode
    n = rng.randint(nmin, nmax)
    order = list(range(1, n + 1))
    if m != "straight":
        rng.shuffle(order)
    l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
    if m == "whole":
        l, r = 1, n
    elif m == "front":
        l = 1
    elif m == "back":
        r = n
    elif m == "single":
        r = l
    top = 3 if m == "small" else 1000000
    v = [rng.randint(1, top) for _ in range(n)]
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {order[0]} {l} {r}")
    out.append(" ".join(map(str, v)))
    out.append(" ".join(map(str, nxt[1:])))
print("\n".join(out))
