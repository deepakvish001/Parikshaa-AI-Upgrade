# Args: seed t maxn [mode]. Prints one test: t values of n in 1..maxn.
# Modes: random (default, uniform), log (n = 10^x with x uniform, so all sizes appear),
#        pow (powers of 2, 3 and 6 and their neighbours), dup (few different n, many repeats),
#        top (n close to maxn), tiny (every n is at most 12, so the base cases decide the answer).
import random
import sys

args = sys.stdin.readline().split()
seed, t, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def one():
    if mode == "log":
        return max(1, min(maxn, int(10 ** rng.uniform(0, len(str(maxn)) - 1 + 0.999))))
    if mode == "pow":
        base = rng.choice([2, 3, 6])
        p = 1
        cands = []
        while p <= maxn:
            cands.append(p)
            p *= base
        v = rng.choice(cands) + rng.choice([-1, 0, 0, 1])
        return max(1, min(maxn, v))
    if mode == "top":
        return maxn - rng.randint(0, min(maxn - 1, 1000))
    if mode == "tiny":
        return rng.randint(1, min(12, maxn))
    return rng.randint(1, maxn)


if mode == "dup":
    pool = [rng.randint(1, maxn) for _ in range(5)]
    vals = [rng.choice(pool) for _ in range(t)]
else:
    vals = [one() for _ in range(t)]
print(t)
print("\n".join(map(str, vals)))
