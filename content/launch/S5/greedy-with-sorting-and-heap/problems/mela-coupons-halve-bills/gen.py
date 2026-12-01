# Args: seed t n k maxa [mode]. Prints one test file with t families.
# n = 0 picks a random n in 1..6 per family; k = -1 picks a random k in 0..8. Bills are in 1..maxa.
# Modes: random (default),
#        giant (one bill far bigger than the rest: it deserves many coupons),
#        many (k much larger than needed: bills reach 0 and spare coupons are wasted),
#        odd (odd bills only: rounding down matters every time).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n0, k0, maxa = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)

lines = [str(t)]
for _ in range(t):
    n = n0 if n0 > 0 else rng.randint(1, 6)
    k = k0 if k0 >= 0 else rng.randint(0, 8)
    if mode == "giant":
        a = [rng.randint(1, max(1, maxa // 50)) for _ in range(n)]
        a[rng.randrange(n)] = rng.randint(maxa // 2, maxa)
    elif mode == "odd":
        a = [rng.randint(0, (maxa - 1) // 2) * 2 + 1 for _ in range(n)]
    else:
        a = [rng.randint(1, maxa) for _ in range(n)]
    if mode == "many":
        k = k0 if k0 >= 0 else rng.randint(10, 40)
    lines.append(f"{n} {k}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
