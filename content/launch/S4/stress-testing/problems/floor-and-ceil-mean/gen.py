# Args: seed n maxv mode. Prints one test: n, then n values.
# Size note: the statement allows n up to 2 * 10^5 and |a[i]| up to 10^12, but 2 * 10^5 values of
# up to 15 bytes would pass the 900 KB test cap. So the tests with n = 2 * 10^5 use maxv = 99 (at most
# 4 bytes per value), and the tests with values near 10^12 use n up to 5.5 * 10^4 (under 830 KB).
# Modes:
#   random   - every value uniform in -maxv..maxv
#   neg      - every value in -maxv..-1 (a negative sum)
#   pos      - every value in 1..maxv
#   nearup   - every value is maxv except 1 that is maxv - 1: the sum is n * maxv - 1, so the
#              mean is just below an integer (a float rounds it up to maxv)
#   neardown - every value is -maxv except 1 that is -maxv + 1: the mean is just above -maxv
#   divneg   - random negative values, the last one adjusted so that n divides the sum
#   negodd   - random values with a negative sum that n does not divide
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "neg":
    a = [rng.randint(-maxv, -1) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "nearup":
    a = [maxv] * n
    a[rng.randrange(n)] = maxv - 1
elif mode == "neardown":
    a = [-maxv] * n
    a[rng.randrange(n)] = -maxv + 1
elif mode == "divneg":
    a = [rng.randint(-maxv, -1) for _ in range(n)]
    r = sum(a) % n  # lower the sum by r so that n divides it; every value stays in -maxv..-1
    i = n - 1
    while r > 0:
        take = min(r, a[i] + maxv)  # how far a[i] can still go down
        a[i] -= take
        r -= take
        i -= 1
elif mode == "negodd":
    while True:
        a = [rng.randint(-maxv, maxv // 2) for _ in range(n)]
        if sum(a) < 0 and sum(a) % n != 0:
            break
else:
    a = [rng.randint(-maxv, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
