# Args: seed n vmode xmode. Prints one test: "n x", then the n bulb codes a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and codes up to 2^30 - 1, but 2 * 10^5 codes of
# 10 digits are about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use
# short codes (vmode bits3, bit1, zero, same: 1 digit each), and the tests with full 30-bit codes
# (vmode big, pow2) stop at about 7 * 10^4 bulbs.
# vmode (the codes):
#   bits3  - random in 0..7
#   bit1   - random in 0..1
#   bits10 - random in 0..1023
#   big    - random in 0..2^30 - 1
#   pow2   - each code is a single bit 2^k, k random in 0..29
#   zero   - every code is 0 (every stretch has XOR 0)
#   same   - every code is the same value v (the prefix XOR swaps between v and 0)
# xmode (the target code x):
#   zero   - x = 0
#   hit    - x is the XOR of a random stretch, so at least 1 stretch matches
#   first  - x is the XOR of a stretch that starts at bulb 1
#   rand   - x random in the range of the codes
#   max    - x = 2^30 - 1
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "bits3"
xmode = args[3] if len(args) > 3 else "hit"
rng = random.Random(seed)
TOP = (1 << 30) - 1

if vmode == "bits3":
    a, bound = [rng.randint(0, 7) for _ in range(n)], 7
elif vmode == "bit1":
    a, bound = [rng.randint(0, 1) for _ in range(n)], 1
elif vmode == "bits10":
    a, bound = [rng.randint(0, 1023) for _ in range(n)], 1023
elif vmode == "big":
    a, bound = [rng.randint(0, TOP) for _ in range(n)], TOP
elif vmode == "pow2":
    a, bound = [1 << rng.randint(0, 29) for _ in range(n)], TOP
elif vmode == "zero":
    a, bound = [0] * n, 1
elif vmode == "same":
    v = rng.randint(1, 7)
    a, bound = [v] * n, 7
else:
    raise SystemExit("unknown vmode " + vmode)


def xor_of(l, r):
    v = 0
    for i in range(l, r + 1):
        v ^= a[i]
    return v


if xmode == "zero":
    x = 0
elif xmode == "hit":
    l = rng.randint(0, n - 1)
    r = rng.randint(l, min(n - 1, l + rng.randint(0, 40)))
    x = xor_of(l, r)
elif xmode == "first":
    x = xor_of(0, rng.randint(0, min(n - 1, 40)))
elif xmode == "rand":
    x = rng.randint(0, bound)
elif xmode == "max":
    x = TOP
else:
    raise SystemExit("unknown xmode " + xmode)

sys.stdout.write(f"{n} {x}\n" + " ".join(map(str, a)) + "\n")
