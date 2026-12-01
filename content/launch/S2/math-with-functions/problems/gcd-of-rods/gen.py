# Args: seed n lo hi [mode]. Prints one test: n, then n rod lengths in lo..hi on one line.
# Modes: random (default), equal (every rod the same length), common (every rod is a multiple
#        of one hidden length G), lastbreak (every rod but the last is a multiple of G = g1 * g2;
#        the last rod is a multiple of g1 only, so the last rod lowers the answer).
import random
import sys

args = sys.stdin.readline().split()
seed, n, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def multiple_of(g):
    # a random multiple of g inside lo..hi (assumes one exists)
    m_lo = max(1, (lo + g - 1) // g)
    return g * rng.randint(m_lo, hi // g)


if mode == "equal":
    v = rng.randint(lo, hi)
    rods = [v] * n
elif mode == "common":
    g = rng.randint(max(1, lo), max(1, hi // 20))
    rods = [multiple_of(g) for _ in range(n)]
elif mode == "lastbreak":
    g2 = rng.randint(2, 30)
    g1 = rng.randint(1, max(1, hi // (g2 * 20)))
    rods = [multiple_of(g1 * g2) for _ in range(n - 1)]
    k = rng.randint(0, (hi // g1 - 1) // g2)
    rods.append(g1 * (g2 * k + 1))
else:
    rods = [rng.randint(lo, hi) for _ in range(n)]
print(n)
print(" ".join(map(str, rods)))
