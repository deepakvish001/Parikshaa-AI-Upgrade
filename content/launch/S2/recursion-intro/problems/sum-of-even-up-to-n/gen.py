# Args: seed t lo hi [mode]. Prints one test.
# Modes: random (default), odd (every n odd), even (every n even), big (every n in hi - 9 .. hi).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(t)]
for _ in range(t):
    if mode == "big":
        n = rng.randint(max(lo, hi - 9), hi)
    else:
        n = rng.randint(lo, hi)
        if mode == "odd" and n % 2 == 0:
            n = n - 1 if n - 1 >= max(lo, 1) else n + 1
        if mode == "even" and n % 2 == 1:
            n = n + 1 if n + 1 <= hi else n - 1
    lines.append(str(n))
print("\n".join(lines))
