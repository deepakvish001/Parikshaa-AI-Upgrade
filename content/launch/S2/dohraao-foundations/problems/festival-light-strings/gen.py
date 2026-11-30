# Args: seed t lo hi [mode]. Prints one test: t strings of R, G, B with lengths in lo..hi.
# Modes: random (default, each bulb any colour), runs (runs of 1..6 equal bulbs),
#        same (every bulb one colour), pretty (no two neighbours equal),
#        endrun (a pretty string that ends with a run of 2..5 equal bulbs).
# The caller keeps t * hi within the limit on the total length (5*10^5).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
COLOURS = "RGB"


def other(c):
    return rng.choice([x for x in COLOURS if x != c])


lines = [str(t)]
for _ in range(t):
    n = rng.randint(lo, hi)
    if mode == "same":
        s = rng.choice(COLOURS) * n
    elif mode == "runs":
        parts, c, size = [], rng.choice(COLOURS), 0
        while size < n:
            r = min(rng.randint(1, 6), n - size)
            parts.append(c * r)
            size += r
            c = other(c)
        s = "".join(parts)
    elif mode in ("pretty", "endrun"):
        chars = [rng.choice(COLOURS)]
        while len(chars) < n:
            chars.append(other(chars[-1]))
        if mode == "endrun" and n >= 2:
            r = min(rng.randint(2, 5), n)
            for i in range(n - r, n):
                chars[i] = chars[n - r]
        s = "".join(chars)
    else:
        s = "".join(rng.choice(COLOURS) for _ in range(n))
    lines.append(s)
print("\n".join(lines))
