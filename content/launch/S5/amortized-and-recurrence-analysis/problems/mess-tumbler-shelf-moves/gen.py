# Args: seed t maxn maxc maxk [mode]. Prints one test: t lines "n c k".
# Modes: random (default); exact (n is exactly a shelf size c + j*k, so the last shelf is just full);
#        plusone (n = c + j*k + 1, one tumbler more than a full shelf); fits (n <= c);
#        heavy (c and k tiny, n close to maxn: the biggest answers); mixed (a mix of all).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn, maxc, maxk = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)


def one(m):
    if m == "mixed":
        m = rng.choice(["random", "exact", "plusone", "fits", "heavy"])
    if m == "heavy":
        c = rng.randint(1, min(3, maxc))
        k = rng.randint(1, min(3, maxk))
        n = rng.randint(max(1, maxn - 1000), maxn)
        return n, c, k
    if m == "fits":
        c = rng.randint(1, maxc)
        n = rng.randint(1, min(c, maxn))
        k = rng.randint(1, maxk)
        return n, c, k
    if m in ("exact", "plusone"):
        while True:
            c = rng.randint(1, min(maxc, maxn))
            k = rng.randint(1, maxk)
            if c + k > maxn:
                continue
            j = rng.randint(1, (maxn - c) // k)
            n = c + j * k + (1 if m == "plusone" else 0)
            if n <= maxn:
                return n, c, k
    n = rng.randint(1, maxn)
    c = rng.randint(1, maxc)
    k = rng.randint(1, maxk)
    return n, c, k


lines = [str(t)]
for _ in range(t):
    lines.append("%d %d %d" % one(mode))
print("\n".join(lines))
