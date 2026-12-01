# Args: seed t lmin lmax [mode]. Prints t pairs of numbers as digit lists (units digit first).
# Each length is in lmin..lmax; the last digit (the leading digit of the number) is not 0,
# except for the number 0 itself, which is the single digit 0.
# Modes: random (default), nines (many 9s, so carries run a long way),
#        lopsided (one number has 1..3 digits, the other is long with many 9s),
#        finalcarry (both numbers have the same length and their leading digits add to 10 or more),
#        zeros (many 0 digits, and sometimes the number 0).
import random
import sys

args = sys.stdin.readline().split()
seed, t, lmin, lmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def number(length, digit):
    if length == 1 and mode == "zeros" and rng.random() < 0.5:
        return [0]
    ds = [digit() for _ in range(length)]
    if ds[-1] == 0:
        ds[-1] = rng.randint(1, 9)
    return ds


out = [str(t)]
for _ in range(t):
    la = rng.randint(lmin, lmax)
    lb = rng.randint(lmin, lmax)
    if mode == "lopsided":
        digit = lambda: 9 if rng.random() < 0.5 else rng.randint(0, 9)
    elif mode == "nines":
        digit = lambda: 9 if rng.random() < 0.9 else rng.randint(0, 9)
    elif mode == "zeros":
        digit = lambda: 0 if rng.random() < 0.7 else rng.randint(0, 9)
    else:
        digit = lambda: rng.randint(0, 9)
    if mode == "lopsided":
        lb = rng.randint(1, max(1, min(lmax, 3)))
    if mode == "finalcarry":
        lb = la
    a = number(la, digit)
    b = number(lb, digit)
    if mode == "finalcarry":
        a[-1] = rng.randint(5, 9)
        b[-1] = rng.randint(10 - a[-1], 9)
    if rng.random() < 0.5:
        a, b = b, a
    out.append(f"{len(a)} {len(b)}")
    out.append(" ".join(map(str, a)))
    out.append(" ".join(map(str, b)))
print("\n".join(out))
