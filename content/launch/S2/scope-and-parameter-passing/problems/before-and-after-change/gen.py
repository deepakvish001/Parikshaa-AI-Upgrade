# Args: seed n q lo hi xlo xhi [mode]. Prints one test: n starting points in lo..hi,
# then q operations "l r x" with x in xlo..xhi.
# Modes: random (default), full (every operation covers 1..n), single (l == r),
#        tail (every operation ends at r = n), wide (long ranges that start near 1).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, lo, hi, xlo, xhi = map(int, args[:7])
mode = args[7] if len(args) > 7 else "random"
rng = random.Random(seed)
lines = [f"{n} {q}", " ".join(str(rng.randint(lo, hi)) for _ in range(n))]
for _ in range(q):
    if mode == "full":
        l, r = 1, n
    elif mode == "single":
        l = rng.randint(1, n)
        r = l
    elif mode == "tail":
        l, r = rng.randint(1, n), n
    elif mode == "wide":
        l = rng.randint(1, max(1, n // 10))
        r = rng.randint(max(l, n - n // 10), n)
    else:
        l = rng.randint(1, n)
        r = rng.randint(l, n)
    lines.append(f"{l} {r} {rng.randint(xlo, xhi)}")
print("\n".join(lines))
