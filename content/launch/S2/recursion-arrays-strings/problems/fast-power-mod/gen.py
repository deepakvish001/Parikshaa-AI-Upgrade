# Args: seed t bmax emax mlo mhi [mode]. Prints one test: t, then t lines "b e m"
# with 0 <= b <= bmax, 0 <= e <= emax, mlo <= m <= mhi.
# Modes: random (default); bigb (b is at least bmax / 10, so b mod m matters); odd (every e is odd);
# edgy (every fourth line has e = 0, every fifth has m = 1, the rest random); pow2 (e is a power of two, or one less).
import random
import sys

args = sys.stdin.readline().split()
seed, t, bmax, emax, mlo, mhi = map(int, args[:6])
mode = args[6] if len(args) > 6 else "random"
rng = random.Random(seed)
lines = [str(t)]
for k in range(t):
    b = rng.randint(0, bmax)
    e = rng.randint(0, emax)
    m = rng.randint(mlo, mhi)
    if mode == "bigb":
        b = rng.randint(bmax // 10, bmax)
    elif mode == "odd":
        e = e | 1 if e < emax else (e - 1) | 1
    elif mode == "edgy":
        if k % 4 == 0:
            e = 0
        if k % 5 == 0:
            m = 1
    elif mode == "pow2":
        p = rng.randint(0, max(0, emax.bit_length() - 1))
        e = (1 << p) - rng.randint(0, 1)
        e = max(0, min(e, emax))
    lines.append(f"{b} {e} {m}")
print("\n".join(lines))
