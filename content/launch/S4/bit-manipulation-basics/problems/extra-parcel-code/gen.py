# Args: seed n maxv mode. Prints one test: n, the n morning codes, the n + 1 evening codes.
# Size: n = 2 * 10^4 means 40001 codes of up to 19 digits, about 800 KB.
# Modes:
#   random - codes uniform in 1..maxv, the extra code too
#   dup    - few different codes (many repeats), and the extra code is one that is already there
#   big    - codes in 2^31..maxv, so 32-bit totals wrap
#   same   - every morning code is the same value c, the extra code is c too
#   lastx  - the evening list is the morning list in the same order with the extra code last
#   firstx - the extra code is put first in the evening list, the rest shuffled
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "dup":
    pool = [rng.randint(1, maxv) for _ in range(max(1, min(5, n)))]
    a = [rng.choice(pool) for _ in range(n)]
    extra = rng.choice(a)
elif mode == "big":
    lo = min(2**31, maxv)
    a = [rng.randint(lo, maxv) for _ in range(n)]
    extra = rng.randint(lo, maxv)
elif mode == "same":
    c = rng.randint(1, maxv)
    a = [c] * n
    extra = c
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
    extra = rng.randint(1, maxv)
rng.shuffle(a)
if mode == "lastx":
    b = a[:] + [extra]
elif mode == "firstx":
    rest = a[:]
    rng.shuffle(rest)
    b = [extra] + rest
else:
    b = a[:] + [extra]
    rng.shuffle(b)
print(n)
print(" ".join(map(str, a)))
print(" ".join(map(str, b)))
