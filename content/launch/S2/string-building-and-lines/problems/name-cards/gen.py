# Args: seed n wmax [mode]. Prints one test: n lines "first last city", each word 1..wmax letters.
# Modes: random (default: each word is small, capital, or mixed case), lower (all small letters),
#        upper (all capitals), long (every word has exactly wmax letters, mixed case).
import random
import sys

args = sys.stdin.readline().split()
seed, n, wmax = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
LOWER = "abcdefghijklmnopqrstuvwxyz"


def word():
    m = wmax if mode == "long" else rng.randint(1, wmax)
    w = "".join(rng.choice(LOWER) for _ in range(m))
    if mode == "lower":
        return w
    if mode == "upper":
        return w.upper()
    r = rng.random()
    if r < 0.3:
        return w
    if r < 0.5:
        return w.upper()
    if r < 0.75:
        return w[0].upper() + w[1:]
    return "".join(c.upper() if rng.random() < 0.5 else c for c in w)


lines = [str(n)]
for _ in range(n):
    lines.append(" ".join(word() for _ in range(3)))
print("\n".join(lines))
