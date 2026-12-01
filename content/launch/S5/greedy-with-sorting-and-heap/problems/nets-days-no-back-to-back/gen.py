# Args: seed t n k maxa [mode]. Prints one test file with t seasons.
# n = 0 picks a random n in 1..10 per season. k = 0 picks a random k in 1..ceil(n/2);
# k = -1 uses the largest k, ceil(n/2); k = -2 uses about n/4 (at least 1). Points are in 1..maxa.
# Modes: random (default),
#        peaks (groups x, y, x with x < y < 2x: the middle day looks best but its two neighbours win),
#        edgebig (a huge day next to an edge and k at its largest: the edges must be handled),
#        flat (every day has the same points),
#        big (points near maxa: the total passes 2^31),
#        zigzag (low, high, low, high: the best plan is almost every other day).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxa = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 10)
    top = (n + 1) // 2
    if k0 > 0:
        k = min(k0, top)
    elif k0 == -1:
        k = top
    elif k0 == -2:
        k = max(1, n // 4)
    else:
        k = rng.randint(1, top)
    if mode == "peaks":
        a = []
        while len(a) < n:
            x = rng.randint(max(1, maxa // 4), max(1, maxa // 2))
            y = min(maxa, rng.randint(x + 1, 2 * x - 1) if x >= 2 else x + 1)
            a += [x, y, x]
        a = a[:n]
    elif mode == "edgebig":
        a = [rng.randint(1, max(1, maxa // 3)) for _ in range(n)]
        for j in (1, n - 2):
            if 0 <= j < n:
                a[j] = rng.randint(maxa * 2 // 3, maxa)
    elif mode == "flat":
        v = rng.randint(1, maxa)
        a = [v] * n
    elif mode == "big":
        a = [rng.randint(maxa * 9 // 10, maxa) for _ in range(n)]
    elif mode == "zigzag":
        a = [rng.randint(1, max(1, maxa // 10)) if j % 2 == 0 else rng.randint(maxa // 2, maxa) for j in range(n)]
    else:
        a = [rng.randint(1, maxa) for _ in range(n)]
    a = [min(max(x, 1), maxa) for x in a]
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
