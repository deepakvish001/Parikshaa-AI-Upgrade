# Args: seed t nlo nhi [mode] [vmax]. Prints one test: t pairs of lines, each with n in nlo..nhi stations.
# Line A is p stations of its own, line B is q stations of its own, then c shared stations (the trunk);
# c = 0 means the lines never meet. Station codes are random in 1..vmax (small vmax = many equal codes).
# Modes: random, nojoin (c = 0), same (a = b), sub (q = 0: b is on line A), last (c = 1),
#        uneven (p and q differ a lot, c >= 2), long (p and q about n / 2 each, small trunk),
#        twin (stations at the same distance from a and b share a code, so comparing codes stops early).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
vmax = int(args[5]) if len(args) > 5 else 5
rng = random.Random(seed)


def make(n):
    perm = list(range(1, n + 1))
    rng.shuffle(perm)
    if mode == "long":
        c = rng.randint(0, 3)
        c = min(c, n - 2)
        p = (n - c) // 2
        q = n - c - p
    else:
        used = rng.randint(1, n)
        if mode == "nojoin":
            c = 0
        elif mode == "last":
            c = 1
        elif mode in ("same", "sub"):
            c = rng.randint(1, used)
        elif mode == "uneven":
            c = min(used, rng.randint(2, max(2, used // 3)))
        else:
            c = rng.randint(0, used) if rng.random() < 0.8 else 0
        rest = used - c
        if mode in ("same", "sub"):
            p, q = (0 if mode == "same" else rest), 0
        elif mode == "uneven":
            p = rest
            q = 0 if rest == 0 else rng.randint(0, max(0, rest // 4))
            p = rest - q
        else:
            p = rng.randint(0, rest)
            q = rest - p
        if c == 0:
            # both lines need at least one station of their own
            if p + q < 2:
                if n >= 2:
                    p, q = 1, 1
                else:
                    p, q, c = 0, 0, 1
            elif p == 0:
                p, q = 1, q - 1
            elif q == 0:
                p, q = p - 1, 1
    A = perm[:p]
    B = perm[p:p + q]
    C = perm[p + q:p + q + c]
    off = perm[p + q + c:]
    nxt = [0] * (n + 1)
    for line in (A + C, B + C):
        for x, y in zip(line, line[1:]):
            nxt[x] = y
        if line:
            nxt[line[-1]] = 0
    for v in off:
        nxt[v] = rng.randint(0, n)
    a = (A + C)[0]
    b = (B + C)[0]
    val = [rng.randint(1, vmax) for _ in range(n + 1)]
    if mode == "twin":
        la, lb = A + C, B + C
        for x, y in zip(la, lb):
            if x != y:
                val[y] = val[x]
    return a, b, val, nxt


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == "long":
        n = max(n, 4)
    a, b, val, nxt = make(n)
    lines.append(f"{n} {a} {b}")
    lines.append(" ".join(map(str, val[1:])))
    lines.append(" ".join(map(str, nxt[1:])))
print("\n".join(lines))
