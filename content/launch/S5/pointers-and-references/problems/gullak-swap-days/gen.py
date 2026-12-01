# Args: seed t mtotal xmax [mode]. Prints t tests whose day counts add up to about mtotal.
# Start amounts are in 0..xmax, deposits in 1..xmax.
# Modes: random (default), swaps (most days are "S"), heavy (deposits near xmax, so sums pass 2^31),
#        uneven (Aman and Bina start very differently, so a lost swap always shows).
import random
import sys

args = sys.stdin.readline().split()
seed, t, mtotal, xmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
base, extra = divmod(mtotal, t)
lines = [str(t)]
for i in range(t):
    m = max(1, base + (1 if i < extra else 0))
    if mode == "uneven":
        a, b = rng.randint(0, xmax // 100), rng.randint(xmax // 2, xmax)
        if rng.random() < 0.5:
            a, b = b, a
    else:
        a, b = rng.randint(0, xmax), rng.randint(0, xmax)
    lines.append(f"{a} {b} {m}")
    for _ in range(m):
        r = rng.random()
        ps = 0.7 if mode == "swaps" else 0.35
        if r < ps:
            lines.append("S")
        else:
            x = rng.randint(max(1, xmax - 1000), xmax) if mode == "heavy" else rng.randint(1, xmax)
            lines.append(("A " if rng.random() < 0.5 else "B ") + str(x))
print("\n".join(lines))
