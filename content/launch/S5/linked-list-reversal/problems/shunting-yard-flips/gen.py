# Args: seed t nmin nmax qmin qmax [mode]. Prints t rakes. Each: "n q h", then next[] (a random order of
# coaches 1..n), then q lines "l r p" with 1 <= l <= r <= n and 0 <= p <= n - (r - l + 1).
# Modes: random (default), front (l = 1 often, p = 0 often), back (r = n often, p at the end often),
#        inplace (p = l - 1 often: the piece is turned where it stands), long (pieces of n/2 .. n coaches),
#        single (l = r often), near (p is within a few places of l, just where the old and the new counting differ),
#        mix (each operation picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmin, nmax, qmin, qmax = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
MODES = ["random", "front", "back", "inplace", "long", "single"]


def op(m, n):
    if m == "long":
        length = rng.randint(max(1, n // 2), n)
        l = rng.randint(1, n - length + 1)
        r = l + length - 1
    elif m == "single":
        l = r = rng.randint(1, n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
        if m == "front" and rng.random() < 0.6:
            l = 1
        if m == "back" and rng.random() < 0.6:
            r = n
    rest = n - (r - l + 1)
    p = rng.randint(0, rest)
    if m == "inplace" and rng.random() < 0.7:
        p = l - 1
    if m == "front" and rng.random() < 0.5:
        p = 0
    if m == "back" and rng.random() < 0.5:
        p = rest
    if m == "near":
        p = min(rest, max(0, l - 1 + rng.randint(-2, 3)))
    return l, r, p


out = [str(t)]
for _ in range(t):
    n = rng.randint(nmin, nmax)
    q = rng.randint(qmin, qmax)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    nxt = [0] * (n + 1)
    for a, b in zip(order, order[1:]):
        nxt[a] = b
    out.append(f"{n} {q} {order[0]}")
    out.append(" ".join(map(str, nxt[1:])))
    for _ in range(q):
        m = rng.choice(MODES) if mode == "mix" else mode
        out.append("%d %d %d" % op(m, n))
print("\n".join(out))
