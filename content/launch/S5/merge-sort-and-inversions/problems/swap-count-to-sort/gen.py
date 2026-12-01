# Args: seed t nlo nhi lo hi [mode]. Prints t lines of students: each n in nlo..nhi, heights in lo..hi.
# The sum of n is kept at most 10^5 (the last lines get shorter if needed).
# Modes: random (default), reversed (tallest first, all different when the range allows: the most swaps
#        for shortest-first),
#        sorted (shortest first: the most swaps for tallest-first), dup (only 3 heights: many equal pairs),
#        same (everyone the same height), mixed (each line picks one of the modes above).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, lo, hi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)


def line(n, m):
    if m == "reversed":
        if n <= hi - lo + 1:
            return sorted(rng.sample(range(lo, hi + 1), n), reverse=True)
        return sorted((rng.randint(lo, hi) for _ in range(n)), reverse=True)
    if m == "sorted":
        return sorted(rng.randint(lo, hi) for _ in range(n))
    if m == "dup":
        pool = [rng.randint(lo, hi) for _ in range(3)]
        return [rng.choice(pool) for _ in range(n)]
    if m == "same":
        return [rng.randint(lo, hi)] * n
    return [rng.randint(lo, hi) for _ in range(n)]


left = 100000
lines = [str(t)]
for q in range(t):
    n = min(rng.randint(nlo, nhi), left - (t - q - 1))
    left -= n
    m = rng.choice(["random", "reversed", "sorted", "dup", "same"]) if mode == "mixed" else mode
    lines.append(str(n))
    lines.append(" ".join(map(str, line(n, m))))
print("\n".join(lines))
