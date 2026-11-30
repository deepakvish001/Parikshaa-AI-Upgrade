# Args: seed t lo hi [mode]. Prints one test: t pairs of digit strings, each of lo..hi digits
# (1 <= lo <= hi <= 100000, sum of all lengths <= 400000).
# Modes: random (default), carry (one number is all 9s, so the carry runs to the left end),
#        zeros (leading zeros on both), allzero (only the digit 0), skew (one long, one short),
#        nines (both all 9s).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
BUDGET = 400000
used = 0


def digits(n, first_nonzero=True):
    s = [rng.choice("0123456789") for _ in range(n)]
    if first_nonzero and n > 1 and s[0] == "0":
        s[0] = rng.choice("123456789")
    return "".join(s)


lines = [str(t)]
for k in range(t):
    la, lb = rng.randint(lo, hi), rng.randint(lo, hi)
    if mode == "skew":
        lb = rng.randint(1, max(1, min(hi, 3)))
    left = BUDGET - used - 2 * (t - k - 1)
    while la + lb > left:
        if la >= lb:
            la -= 1
        else:
            lb -= 1
    la, lb = max(1, la), max(1, lb)
    used += la + lb
    if mode == "carry":
        a = "9" * la
        b = "1" if rng.random() < 0.5 else digits(lb)
    elif mode == "nines":
        a, b = "9" * la, "9" * lb
    elif mode == "zeros":
        za, zb = rng.randint(0, la - 1), rng.randint(0, lb - 1)
        a = "0" * za + digits(la - za)
        b = "0" * zb + digits(lb - zb)
    elif mode == "allzero":
        a, b = "0" * la, "0" * lb
    else:
        a, b = digits(la), digits(lb)
    if rng.random() < 0.5:
        a, b = b, a
    lines.append(a + " " + b)
print("\n".join(lines))
