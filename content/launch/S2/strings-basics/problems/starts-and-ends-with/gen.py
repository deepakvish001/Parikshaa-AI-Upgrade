# Args: seed t lo hi [mode]. Prints one test: t lines "w p", each word of length lo..hi (p may be longer than w).
# Modes: mix (default: prefix, suffix, both, longer and random cases), longer (p is often longer than w),
#        both (p is often both a prefix and a suffix), tiny (letters a and b only, so matches happen by chance).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "mix"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"


def word(n, pool):
    return "".join(rng.choice(pool) for _ in range(n))


lines = [str(t)]
for _ in range(t):
    pool = "ab" if mode == "tiny" else LOWER
    n = rng.randint(lo, hi)
    w = word(n, pool)
    r = rng.random()
    if mode == "longer" and r < 0.6 and n < hi:
        m = rng.randint(n + 1, hi)
        p = (w + word(m - n, pool)) if rng.random() < 0.5 else (word(m - n, pool) + w)
    elif mode == "both" and r < 0.6:
        k = rng.randint(1, max(1, n // 2))
        p = w[:k]
        w = p + w[k:n - k] + p if n >= 2 * k else p
    elif mode == "tiny":
        p = word(rng.randint(1, min(hi, 4)), pool)
    else:
        m = rng.randint(1, n)
        if r < 0.25:
            p = w[:m]
        elif r < 0.5:
            p = w[n - m:]
        elif r < 0.6:
            p = w
        elif r < 0.75 and n < hi:
            p = w + word(rng.randint(1, hi - n), pool)
        else:
            p = word(m, pool)
    lines.append(w + " " + p)
print("\n".join(lines))
