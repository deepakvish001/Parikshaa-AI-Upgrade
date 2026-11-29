# Args: seed t nlo nhi lo hi mode. Prints one test: t, then t arrays (n on one line, the values on the next).
# Each n is random in nlo..hi of n; values are in lo..hi.
# mode 0: random values. mode 1: non-decreasing (with ties). mode 2: non-decreasing, then one random
# position gets a smaller value, so there is exactly one place to find. mode 3: like 2, but values come
# from a small range so there are many equal neighbours before the drop.
import random
import sys

args = sys.stdin.readline().split()
seed, t, nlo, nhi, lo, hi, mode = map(int, args[:7])
rng = random.Random(seed)
out = [str(t)]
for _ in range(t):
    n = rng.randint(nlo, nhi)
    if mode == 0:
        a = [rng.randint(lo, hi) for _ in range(n)]
    else:
        small_hi = hi if mode != 3 else min(hi, lo + 5)
        a = sorted(rng.randint(lo, small_hi) for _ in range(n))
        if mode >= 2 and n >= 2:
            j = rng.randint(1, n - 1)
            if a[j - 1] > lo:
                a[j] = rng.randint(lo, a[j - 1] - 1)
    out.append(str(n))
    out.append(" ".join(map(str, a)))
print("\n".join(out))
