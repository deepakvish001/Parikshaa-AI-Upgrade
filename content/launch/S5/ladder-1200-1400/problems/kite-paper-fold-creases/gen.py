# Args: seed q nlo nhi [mode]. Prints one test: q queries (n, p) with nlo <= n <= nhi.
# Modes: random (p uniform in 1..2^n - 1), marks (p is a middle or a quarter mark, or one off it:
#        the places where the recursion changes branch), ends (p = 1, 2^n - 1, or the middle),
#        far (p in the right half, as far right as possible: the slow count walks almost 2^n positions),
#        word (p is at most 2 away from 2^30, 2^31 or 2^32 when the pattern is that long: 32-bit
#        positions or counts break here).
import random
import sys

args = sys.stdin.readline().split()
seed, q, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
lines = [str(q)]
for _ in range(q):
    n = rng.randint(lo, hi)
    top = (1 << n) - 1
    if mode == "marks":
        k = rng.randint(1, n)
        base = rng.randrange(0, 1 << (n - k)) * (1 << k) + (1 << (k - 1))
        p = min(top, max(1, base + rng.choice([-1, 0, 0, 1])))
    elif mode == "ends":
        p = rng.choice([1, top, 1 << (n - 1)])
    elif mode == "far":
        p = rng.randint(max(1, top - (top >> 3)), top)
    elif mode == "word":
        p = min(top, max(1, (1 << rng.randint(30, 32)) + rng.randint(-2, 2)))
    else:
        p = rng.randint(1, top)
    lines.append(f"{n} {p}")
print("\n".join(lines))
