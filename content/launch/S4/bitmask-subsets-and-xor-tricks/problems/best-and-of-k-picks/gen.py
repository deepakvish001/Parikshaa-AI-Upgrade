# Generator for best-and-of-k-picks. stdin: seed n k mode [bits]
#   k     - a number, or "n" (k = n), or "half" (k = n // 2, at least 2)
#   bits  - the codes are below 2^bits (default 30); small bits give short numbers
# modes:
#   rand   - every code uniform below 2^bits
#   plant  - a hidden grade T; about k + a few codes contain T, the rest are random
#   trap   - many codes have each high bit, but few have 2 high bits together
#            (breaks "keep every bit that k codes have on its own")
#   bigone - plant, plus 1 + (k - 1) // 2 very large codes that share little with T
#            (breaks "AND the k largest codes")
#   odd    - plant with T odd (bit 0 set), so the answer uses bit 0
#   top    - plant with bit 29 in T
#   dup    - only a few distinct codes, many copies
#   exact  - exactly k codes contain a hidden grade T, no extra ones (breaks "more than k" for "at least k")
#   order  - k codes are only the top bit, the others have every lower bit
#            (breaks a bit loop that runs from bit 0 upwards)
#   full   - every code is 2^30 - 1 (the largest answer)
#   zero   - codes are single bits, so every bundle of 2 or more has AND 0 unless 2 share a bit
import random
import sys

args = sys.stdin.readline().split()
seed, n, kk, mode = int(args[0]), int(args[1]), args[2], args[3]
bits = int(args[4]) if len(args) > 4 else 30
rng = random.Random(seed)
if kk == "n":
    k = n
elif kk == "half":
    k = max(2, n // 2)
else:
    k = int(kk)
M = (1 << bits) - 1


def rnd():
    return rng.randint(0, M)


def target(force_odd=False, force_top=False):
    t = 0
    for b in range(bits):
        if rng.random() < 0.35:
            t |= 1 << b
    if force_odd:
        t |= 1
    if force_top:
        t |= 1 << (bits - 1)
    return t


def plant(t, extra=None):
    c = min(n, k + (rng.randint(0, 3) if extra is None else extra))
    a = [t | (rnd() & rnd()) for _ in range(c)]
    a += [rnd() & ~t if rng.random() < 0.5 else rnd() for _ in range(n - c)]
    return a


if mode == "rand":
    a = [rnd() for _ in range(n)]
elif mode == "plant":
    a = plant(target())
elif mode == "odd":
    a = plant(target(force_odd=True))
elif mode == "top":
    a = plant(target(force_top=True))
elif mode == "trap":
    # bit b (high half) is held by k codes, but those groups barely overlap
    a = []
    hi = list(range(bits // 2, bits))
    for i in range(n):
        v = rng.randint(0, (1 << (bits // 2)) - 1)
        v |= 1 << hi[i % len(hi)]
        a.append(v)
    rng.shuffle(a)
elif mode == "bigone":
    t = target()
    hb = 1 << (bits - 1)
    t &= ~hb
    a = plant(t, extra=0)
    for i in range(min(n - k, 1 + (k - 1) // 2)):
        a[k + i] = hb | (rnd() & ~t)
elif mode == "dup":
    pool = [rnd() for _ in range(rng.randint(2, 5))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "exact":
    t = target(force_top=True) | 1
    a = [t | (rnd() & rnd()) for _ in range(k)]
    for _ in range(n - k):
        v = t | rnd()
        a.append(v & ~(1 << rng.choice([b for b in range(bits) if t >> b & 1])))
elif mode == "order":
    hb = 1 << (bits - 1)
    a = [hb] * k + [hb - 1] * (n - k)
elif mode == "full":
    a = [(1 << 30) - 1] * n
elif mode == "zero":
    a = [1 << (i % bits) for i in range(n)]
    rng.shuffle(a)
else:
    raise SystemExit("unknown mode " + mode)
rng.shuffle(a)
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
