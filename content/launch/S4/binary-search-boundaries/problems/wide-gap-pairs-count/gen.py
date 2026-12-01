# Args: seed n vmode dmode. Prints one test: "n d", then the n joining days in non-decreasing order.
# Size note: the stated limits are n <= 2 * 10^5 and days up to 10^9, but 2 * 10^5 numbers of 10 digits are
# 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short days, 0..999 (vmode small,
# dup, same), and the tests with 10-digit days stop at about 7 * 10^4 students.
# vmode (the joining days, sorted):
#   small  - random days in 0..999 (many repeats when n is large)
#   big    - random days in 0..10^9
#   dup    - only 5 different days, each repeated many times
#   same   - every student joined on the same day
#   step   - 0, 7, 14, 21, ...: equal gaps, so many differences equal d exactly
#   top    - days near 10^9 (a[i] + d passes 2^31 - 1 when d is large)
# dmode (the gap d):
#   zero   - d = 0: every pair counts
#   max    - d = 10^9
#   eq     - d is the difference of 2 random students: some pairs hit a[j] - a[i] = d exactly
#   rand   - d random in 0..(largest day - smallest day + 1)
#   small  - d random in 1..5
#   over   - d one more than the largest difference: the answer is 0
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "small"
dmode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
V = 10**9

if vmode == "small":
    a = [rng.randint(0, 999) for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(0, V) for _ in range(n)]
elif vmode == "dup":
    vals = rng.sample(range(0, 1000), 5)
    a = [rng.choice(vals) for _ in range(n)]
elif vmode == "same":
    v = rng.randint(0, 999)
    a = [v] * n
elif vmode == "step":
    a = [7 * i for i in range(n)]
elif vmode == "top":
    a = [rng.randint(V - 10**6, V) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)
a.sort()
span = a[-1] - a[0]

if dmode == "zero":
    d = 0
elif dmode == "max":
    d = V
elif dmode == "eq":
    i, j = sorted(rng.sample(range(n), 2)) if n >= 2 else (0, 0)
    d = a[j] - a[i]
elif dmode == "rand":
    d = rng.randint(0, span + 1)
elif dmode == "small":
    d = rng.randint(1, 5)
elif dmode == "over":
    d = min(V, span + 1)
else:
    raise SystemExit("unknown dmode " + dmode)

sys.stdout.write(f"{n} {d}\n" + " ".join(map(str, a)) + "\n")
