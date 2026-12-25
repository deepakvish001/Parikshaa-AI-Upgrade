# Args: seed t lo hi [mode]. Prints one test: t pile sizes n in lo..hi.
# Modes: random (default, uniform), log (the number of digits is uniform, so small and huge n mix),
#        pow2 (2^k, 2^k - 1 and 2^k + 1: one long chain of even or odd sizes),
#        alt (numbers with alternating bits like 101010...1 in binary, plus or minus 1:
#             the sizes switch between even and odd on every level),
#        edgehi (2^k + d for k = 40..56 and d in -2..3: where the number of levels changes, at sizes
#             a double cannot hold exactly),
#        max (n close to hi), ones (about a quarter of the n are 1).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def pick_log():
    k = rng.randint(len(str(lo)), len(str(hi)))
    a = max(lo, 10 ** (k - 1))
    b = min(hi, 10 ** k - 1)
    return rng.randint(a, b)


def pick_special(pool):
    while True:
        n = rng.choice(pool) + rng.choice([-1, 0, 0, 1])
        if lo <= n <= hi:
            return n


POW2 = [2 ** k for k in range(0, 58)]
ALT = []
for k in range(1, 58):
    ALT.append(int("10" * (k // 2) + "1" * (k % 2), 2))   # 1, 10, 101, 1010, ...
    ALT.append(int("1" + "01" * (k // 2), 2))             # 1, 101, 10101, ...

lines = [str(t)]
for _ in range(t):
    if mode == "log":
        n = pick_log()
    elif mode == "pow2":
        n = pick_special(POW2)
    elif mode == "alt":
        n = pick_special(ALT)
    elif mode == "edgehi":
        while True:
            n = 2 ** rng.randint(40, 56) + rng.choice([-2, -1, 1, 2, 3])
            if lo <= n <= hi:
                break
    elif mode == "max":
        n = max(lo, hi - rng.randint(0, 10 ** 6))
    elif mode == "ones" and rng.random() < 0.25:
        n = 1
    else:
        n = rng.randint(lo, hi)
    assert lo <= n <= hi
    lines.append(str(n))
print("\n".join(lines))
