# Args: seed n mode. Prints one test: "n", then n order ids on 1 line.
# An order id is 1 to 8 digits and may start with 0 ("0450" and "450" are different ids).
# Modes:
#   small   - ids from a pool of about n / 3 ids (1 to 3 digits for small n), so repeats come often
#   random  - ids of 1 to 8 digits, a mix of new ids and repeats
#   lead    - ids that are the same number with different leading zeros
#   triple  - many ids come 3 times: a "toggle" set brings them back after the third
#   pairs   - the first half is every id twice in a row, the second half is all new ids:
#             a rescan from the start walks the whole first half after every order
#   allrep  - every id comes exactly twice, far apart: the screen is often NONE
#   unique  - every id is new: the first order stays on the screen
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def fresh(used, lo=1, hi=8):
    while True:
        s = "".join(rng.choice("0123456789") for _ in range(rng.randint(lo, hi)))
        if s not in used:
            used.add(s)
            return s


used = set()
if mode == "small":
    pool = [fresh(used, 1, 3 if n <= 300 else 8) for _ in range(max(1, n // 3))]
    ids = [rng.choice(pool) for _ in range(n)]
elif mode == "lead":
    nums = [str(rng.randint(0, 999)) for _ in range(max(1, n // 6))]
    ids = []
    for _ in range(n):
        s = rng.choice(nums)
        ids.append("0" * rng.randint(0, 8 - len(s)) + s)
elif mode == "triple":
    ids = []
    while len(ids) < n:
        x = fresh(used)
        ids += [x] * rng.choice([1, 3, 3, 2])
    ids = ids[:n]
    rng.shuffle(ids)
elif mode == "pairs":
    half = n // 2
    ids = []
    while len(ids) < half:
        x = fresh(used)
        ids += [x, x]
    ids = ids[:half]
    while len(ids) < n:
        ids.append(fresh(used))
elif mode == "allrep":
    base = [fresh(used) for _ in range((n + 1) // 2)]
    ids = base + base[::-1] if rng.random() < 0.5 else base + base
    ids = ids[:n]
elif mode == "unique":
    ids = [fresh(used) for _ in range(n)]
else:
    pool = [fresh(used) for _ in range(max(1, n // 2))]
    ids = [rng.choice(pool) for _ in range(n)]
print(n)
print(" ".join(ids))
