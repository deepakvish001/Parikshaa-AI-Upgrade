# Args: seed t nmax lo hi kmode dmode [nmode]. Prints one test with t wheels.
# Each wheel has n cabins (nmode random: 1..nmax, fixed: exactly nmax) with numbers in lo..hi.
# kmode: small (0..3n), huge (0..10^18), max (10^18), mult (a multiple of n, at most 10^18),
#        big32 (2^31 to 2^40, just past a 32-bit int), zero (k = 0).
# dmode: L, R or mix (each wheel picks L or R).
import random
import sys

args = sys.stdin.readline().split()
seed, t, nmax, lo, hi = map(int, args[:5])
kmode, dmode = args[5], args[6]
nmode = args[7] if len(args) > 7 else "random"
rng = random.Random(seed)
TOP = 10 ** 18
lines = [str(t)]
for _ in range(t):
    n = nmax if nmode == "fixed" else rng.randint(1, nmax)
    if kmode == "small":
        k = rng.randint(0, 3 * n)
    elif kmode == "huge":
        k = rng.randint(0, TOP)
    elif kmode == "max":
        k = TOP
    elif kmode == "mult":
        k = n * rng.randint(0, TOP // n)
    elif kmode == "big32":
        k = rng.randint(2 ** 31, 2 ** 40)
    else:
        k = 0
    d = rng.choice("LR") if dmode == "mix" else dmode
    a = [rng.randint(lo, hi) for _ in range(n)]
    lines.append(f"{n} {k} {d}")
    lines.append(" ".join(map(str, a)))
print("\n".join(lines))
