# Args: seed n q maxv qmode. Prints one test: "n q", the n card numbers (strictly increasing), then the q asked numbers.
# Size note: the statement allows n, q up to 5 * 10^4 and numbers up to 10^9, but 10^5 numbers of 11 bytes would pass
# the 900 KB test cap. So the tests with n = q = 5 * 10^4 use maxv <= 10^6 (at most 8 bytes per number), and the
# tests with numbers up to 10^9 use n = q <= 3 * 10^4.
# Query modes:
#   mix     - half are card numbers on the register, half random in 1..maxv
#   present - every asked number is on the register
#   absent  - asked numbers not on the register (random gaps)
#   far     - numbers above the last card (the doubling runs past the end)
#   small   - numbers at or below the first card
#   pow2    - the numbers on lines 1, 2, 4, 8, ... and their neighbours (+1 / -1), where the doubling stops exactly
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, maxv = int(args[0]), int(args[1]), int(args[2]), int(args[3])
qmode = args[4] if len(args) > 4 else "mix"
rng = random.Random(seed)
a = sorted(rng.sample(range(1, maxv + 1), n))
aset = set(a)
cap = 10**9


def absent():
    for _ in range(60):
        v = rng.randint(1, maxv)
        if v not in aset:
            return v
    return min(cap, a[-1] + 1)


pw = []
p = 1
while p <= n:
    pw.append(p)
    p *= 2
xs = []
for t in range(q):
    if qmode == "present":
        x = rng.choice(a)
    elif qmode == "absent":
        x = absent()
    elif qmode == "far":
        x = rng.randint(min(cap, a[-1] + 1), min(cap, a[-1] + 1 + maxv // 10 + 1))
    elif qmode == "small":
        x = rng.randint(1, a[0])
    elif qmode == "pow2":
        x = a[pw[t % len(pw)] - 1] + [0, -1, 1][(t // len(pw)) % 3]
    else:
        x = rng.choice(a) if t % 2 == 0 else rng.randint(1, maxv)
    xs.append(min(max(x, 1), cap))
print(n, q)
print(" ".join(map(str, a)))
print(" ".join(map(str, xs)))
