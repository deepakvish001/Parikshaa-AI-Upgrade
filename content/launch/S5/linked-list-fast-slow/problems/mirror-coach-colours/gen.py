# Args: seed t nlo nhi [mode] [vmax]. Prints one test: t trains, each with n in nlo..nhi coaches.
# Every coach is on the train: the order is a random permutation, linked with nxt from the head.
# Modes: random (half are mirrors), pal (always a mirror), near (a mirror with one coach changed),
#        midpair (even length, a mirror except that the two middle coaches differ),
#        odd / even (mirrors of odd / even length only),
#        swap (a mirror with two different codes of the first half exchanged, so sums and counts of the two
#        halves still agree). Codes are in 1..vmax.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
vmax = int(args[5]) if len(args) > 5 else 3
rng = random.Random(seed)


def mirror(n):
    half = [rng.randint(1, vmax) for _ in range(n // 2)]
    mid = [rng.randint(1, vmax)] if n % 2 else []
    return half + mid + half[::-1]


def codes_for(n):
    if mode == "pal" or mode in ("odd", "even"):
        return mirror(n)
    if mode == "near":
        c = mirror(n)
        if n >= 2:
            i = rng.randrange(n)
            c[i] = c[i] % vmax + 1 if vmax > 1 else c[i] + 1
        return c
    if mode == "swap":
        c = mirror(n)
        if n >= 4:
            i = rng.randrange(n // 2)
            others = [j for j in range(n // 2) if c[j] != c[i]]
            if others:
                j = rng.choice(others)
                c[i], c[j] = c[j], c[i]
        return c
    if mode == "midpair":
        c = mirror(n)
        m = n // 2
        c[m] = c[m - 1] % vmax + 1 if vmax > 1 else c[m - 1] + 1
        return c
    if rng.random() < 0.5:
        return mirror(n)
    return [rng.randint(1, vmax) for _ in range(n)]


lines = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == "odd" and n % 2 == 0:
        n = n + 1 if n < nhi else n - 1
    if mode in ("even", "midpair") and n % 2 == 1:
        n = n + 1 if n < nhi else n - 1
    n = max(n, 2) if mode in ("even", "midpair") else max(n, 1)
    order = list(range(1, n + 1))
    rng.shuffle(order)
    codes = codes_for(n)
    val = [0] * (n + 1)
    nxt = [0] * (n + 1)
    for k, node in enumerate(order):
        val[node] = codes[k]
        nxt[node] = order[k + 1] if k + 1 < n else 0
    lines.append(f"{n} {order[0]}")
    lines.append(" ".join(map(str, val[1:])))
    lines.append(" ".join(map(str, nxt[1:])))
print("\n".join(lines))
