# Args: seed n mode. Prints one test: "n T", then n prices, all written as text with up to 2 decimals.
# Every price is written in 1 of the shop's styles: "149.50", "149.5", "149", "149.0" (same value, other text).
# Modes:
#   small  - prices from 0.05 to 3.00 in steps of 0.05, T a sum of 2 of them (many pairs; the brute checks these)
#   float  - prices from 0.01 to 20.00, T a sum of 2 of them (double sums like 0.1 + 0.2 miss T)
#   trunc  - prices ending in .29, .57, .15, .35, .2, .99 and their partners (price * 100 truncates 1 paisa low)
#   near   - prices around T / 2, so many pairs miss T by exactly 1 paisa
#   equal  - every price is the same and T is twice it (n * (n - 1) / 2 pairs: needs 64 bits)
#   random - prices from 0.01 to 9999.99, T a sum of 2 of them
#   none   - every price is above T / 2 ... T, so no pair matches
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
MAX = 999999


def fmt(p):
    r, f = divmod(p, 100)
    style = rng.random()
    if f == 0:
        return str(r) if style < 0.5 else (f"{r}.0" if style < 0.75 else f"{r}.00")
    if f % 10 == 0:
        return f"{r}.{f // 10}" if style < 0.6 else f"{r}.{f:02d}"
    return f"{r}.{f:02d}"


if mode == "small":
    a = [5 * rng.randint(1, 60) for _ in range(n)]
    T = rng.choice(a) + rng.choice(a)
elif mode == "float":
    a = [rng.randint(1, 2000) for _ in range(n)]
    T = rng.choice(a) + rng.choice(a)
elif mode == "trunc":
    base = [29, 57, 115, 435, 820, 1999, 58, 1015]
    T = 2 * 1999 if rng.random() < 0.5 else 1999 + 820
    a = []
    for _ in range(n):
        x = rng.choice(base + [T - b for b in base if 0 < T - b <= MAX])
        a.append(x)
elif mode == "near":
    T = 2 * rng.randint(5000, 500000) + rng.randint(0, 1)
    h = T // 2
    a = [h + rng.randint(-3, 3) for _ in range(n)]
elif mode == "equal":
    x = rng.randint(1, MAX)
    a = [x] * n
    T = 2 * x
elif mode == "none":
    T = rng.randint(2, 2 * MAX)
    lo = T // 2 + 1
    a = [rng.randint(lo, MAX) if lo <= MAX else MAX for _ in range(n)]
    if 2 * min(a) <= T:
        T = 2 * min(a) - 1
else:
    a = [rng.randint(1, MAX) for _ in range(n)]
    T = rng.choice(a) + rng.choice(a)
print(n, fmt(T))
print(" ".join(fmt(x) for x in a))
