# Args: seed t maxn maxc [mode]. Prints one test: t lines "n c f".
# Modes: random (default), atgrow (n is exactly a growth push c * f^j + 1), justbefore (n = c * f^j,
#        the array is full but no growth yet), after (n far past the last growth, where the whole-day
#        average is lowest), nogrow (n <= c), mixed,
#        edgecap (the last capacity is close to maxn, so one more multiplication by f overflows 64 bits).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn, maxc = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def caps(c, f, limit):
    res = []
    cap = c
    while cap <= limit:
        res.append(cap)
        cap *= f
    return res


def one(m):
    if m == "mixed":
        m = rng.choice(["random", "atgrow", "justbefore", "after", "nogrow"])
    f = rng.randint(2, 10)
    c = rng.randint(1, maxc)
    if m == "edgecap":
        j = rng.randint(1, 8)
        c = max(1, maxn // f ** j - rng.randint(1, 1000))
        return maxn - rng.randint(0, 5), c, f
    if m == "nogrow":
        return rng.randint(1, min(c, maxn)), c, f
    if m in ("atgrow", "justbefore", "after"):
        cs = caps(c, f, maxn - 1)
        if not cs:
            return rng.randint(1, maxn), c, f
        cap = rng.choice(cs)
        if m == "atgrow":
            return cap + 1, c, f
        if m == "justbefore":
            return cap, c, f
        hi = min(maxn, cap * f)
        lo = min(hi, max(cap + 1, (cap * f) // 2))
        return rng.randint(lo, hi), c, f
    return rng.randint(1, maxn), c, f


lines = [str(t)]
for _ in range(t):
    lines.append("%d %d %d" % one(mode))
print("\n".join(lines))
