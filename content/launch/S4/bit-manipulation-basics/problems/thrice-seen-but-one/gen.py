# Args: seed n vmode spos sval. Prints one test: n, then the n slip amounts on one line.
# Every amount is written on exactly 3 slips, except one amount that is on exactly 1 slip.
# Size note: the stated limits are n <= 10^5 and amounts in the full signed 64-bit range, but 10^5 amounts of
# 20 characters each would be about 2.1 MB, far over the 900 KB input cap. So the tests with n = 10^5 use short
# amounts (vmode short: -99999..99999, at most 7 bytes each), and the tests with full 64-bit amounts stop at
# n = 37000 (at most 21 bytes each, under 800 KB).
# vmode (the amounts written in triplicate):
#   short - distinct random in -99999..99999
#   tiny  - distinct random in -9..9 (n <= 55)
#   full  - distinct random in -2^63..2^63 - 1
#   neg   - distinct random in -2^63..-1
#   pos   - distinct random in 2^31..2^63 - 1 (every amount breaks 32 bits)
#   pow   - distinct values of the form 2^k, -2^k, 2^k - 1, -(2^k - 1) (single bits and long runs of 1s)
#   samelow - distinct values that all share their low 32 bits (they differ only above bit 31)
# spos (where the single slip goes): rand, first, last, late (in the last tenth of the pile)
# sval (the single amount): same (drawn like the others), min (-2^63), max (2^63 - 1), zero, neg (a random
#   negative), high (a random value in 2^32..2^63 - 1), b31 (2^31 + a small number)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "short"
spos = args[3] if len(args) > 3 else "rand"
sval = args[4] if len(args) > 4 else "same"
rng = random.Random(seed)
LO, HI = -(1 << 63), (1 << 63) - 1
k = (n - 1) // 3


low = rng.getrandbits(32) if vmode == "samelow" else 0


def draw():
    if vmode == "short":
        return rng.randint(-99999, 99999)
    if vmode == "tiny":
        return rng.randint(-9, 9)
    if vmode == "full":
        return rng.randint(LO, HI)
    if vmode == "neg":
        return rng.randint(LO, -1)
    if vmode == "pos":
        return rng.randint(1 << 31, HI)
    if vmode == "samelow":
        return (rng.randint(-(1 << 31), (1 << 31) - 1) << 32) | low
    if vmode == "pow":
        e = rng.randint(0, 63)
        v = rng.choice([1 << e, (1 << e) - 1])
        v = -v if rng.random() < 0.5 else v
        return max(LO, min(HI, v))
    raise SystemExit("unknown vmode " + vmode)


def single():
    if sval == "min":
        return LO
    if sval == "max":
        return HI
    if sval == "zero":
        return 0
    if sval == "neg":
        return rng.randint(-10**6, -1) if vmode in ("short", "tiny") else rng.randint(LO, -1)
    if sval == "high":
        return rng.randint(1 << 32, HI)
    if sval == "b31":
        return (1 << 31) + rng.randint(0, 999)
    return draw()


s = single()
seen = {s}
vals = []
while len(vals) < k:
    v = draw()
    if v not in seen:
        seen.add(v)
        vals.append(v)
a = []
for v in vals:
    a += [v, v, v]
rng.shuffle(a)
if spos == "first":
    p = 0
elif spos == "last":
    p = len(a)
elif spos == "late":
    p = rng.randint(len(a) - len(a) // 10, len(a))
else:
    p = rng.randint(0, len(a))
a.insert(p, s)
sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
