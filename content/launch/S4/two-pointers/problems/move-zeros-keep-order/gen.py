# Args: seed n maxv zpct mode. Prints one test: "n", then the n slot values a[1..n] (0 = empty slot).
# Size note: the statement allows n up to 2 * 10^5 and codes up to 10^9, but 2 * 10^5 codes of
# 11 bytes would pass the 900 KB test cap (input and expected output alike). So the tests with
# n = 2 * 10^5 use maxv = 99 (at most 3 bytes per value), and the tests with codes up to 10^9 use
# n up to 6 * 10^4.
# Modes:
#   random    - each slot is empty with chance zpct %, else a code in 1..maxv
#   allzero   - every slot is empty (nothing to lift)
#   nozero    - no slot is empty (nothing to lift)
#   zerofront - the first half is empty, the second half full: every box is lifted
#   zeroback  - the first half full, the second half empty: no box is lifted
#   alternate - box, gap, box, gap, ...
#   onezero   - full, except 1 empty slot at a random place
#   repeat    - codes only from 1..3, so equal codes sit next to each other
#   firstgap  - slot 1 is empty, every other slot is full: n - 1 boxes are lifted (the largest count)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv, zpct = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def code():
    return rng.randint(1, maxv)


if mode == "allzero":
    a = [0] * n
elif mode == "nozero":
    a = [code() for _ in range(n)]
elif mode == "zerofront":
    a = [0] * (n // 2) + [code() for _ in range(n - n // 2)]
elif mode == "zeroback":
    a = [code() for _ in range(n - n // 2)] + [0] * (n // 2)
elif mode == "alternate":
    a = [code() if i % 2 == 0 else 0 for i in range(n)]
elif mode == "onezero":
    a = [code() for _ in range(n)]
    a[rng.randrange(n)] = 0
elif mode == "firstgap":
    a = [0] + [code() for _ in range(n - 1)]
elif mode == "repeat":
    a = [0 if rng.randrange(100) < zpct else rng.randint(1, 3) for _ in range(n)]
else:
    a = [0 if rng.randrange(100) < zpct else code() for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
