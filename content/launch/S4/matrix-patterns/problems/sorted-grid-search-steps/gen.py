# Args: seed n m d q qmode [gmode]. Prints one test: "n m", the n rows of the rack, then q, then the q requests.
# Size note: the statement allows n * m up to 10^5, q up to 10^5 and numbers up to 10^9, but 2 * 10^5
# numbers of 11 bytes would pass the 900 KB test cap. So the tests with n * m = 10^5 and q near 10^5 use
# small steps d (numbers stay under about 2000, at most 5 bytes each), and the tests with numbers near
# 10^9 use a smaller rack and fewer requests.
# The rack is built so every row and every column is non-decreasing:
#   a[i][j] = max(a[i - 1][j], a[i][j - 1]) + a random step in 0..d   (gmode "walk", the default)
#   gmode "flat":  steps are 0 most of the time, so long runs of the same number repeat in rows and columns
#   gmode "even":  a[i][j] = 2 * (i + j) * d: every odd request is missing and makes the walk zigzag
#   gmode "big":   the first cell starts near 10^9 - (n + m) * d, so the numbers are large
# Request modes (qmode):
#   mix     - present numbers, numbers in the gaps, below the smallest and above the largest
#   present - every request is a number from the rack
#   deep    - numbers from the right end of the last 2 rows, so the first row holding them is near the bottom
#   absent  - numbers that are not in the rack
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, d, q = int(args[0]), int(args[1]), int(args[2]), int(args[3]), int(args[4])
qmode = args[5] if len(args) > 5 else "mix"
gmode = args[6] if len(args) > 6 else "walk"
rng = random.Random(seed)

a = [[0] * m for _ in range(n)]
if gmode == "even":
    for i in range(n):
        for j in range(m):
            a[i][j] = 2 * (i + j) * d
else:
    base = 0
    if gmode == "big":
        base = 10**9 - (n + m) * d - 1
    elif gmode == "walk":
        base = rng.randint(0, d)
    for i in range(n):
        for j in range(m):
            up = a[i - 1][j] if i > 0 else base
            left = a[i][j - 1] if j > 0 else base
            if gmode == "flat":
                step = d if rng.random() < 0.08 else 0
            else:
                step = rng.randint(0, d)
            a[i][j] = max(up, left) + step

values = sorted(set(v for row in a for v in row))
vset = set(values)
lo, hi = values[0], values[-1]


def absent():
    for _ in range(50):
        x = rng.randint(max(0, lo - 3), min(10**9, hi + 3))
        if x not in vset:
            return x
    return hi + 1 if hi < 10**9 else (lo - 1 if lo > 0 else hi)


reqs = []
for _ in range(q):
    if qmode == "present":
        x = a[rng.randrange(n)][rng.randrange(m)]
    elif qmode == "deep":
        r = rng.randrange(max(0, n - 2), n)
        x = a[r][rng.randrange(max(0, m - m // 20 - 1), m)]
    elif qmode == "absent":
        x = absent()
    else:
        t = rng.random()
        if t < 0.55:
            x = a[rng.randrange(n)][rng.randrange(m)]
        elif t < 0.8:
            x = absent()
        elif t < 0.9:
            x = max(0, lo - rng.randint(1, 5))
            if x in vset:
                x = absent()
        else:
            x = min(10**9, hi + rng.randint(1, 5))
            if x in vset:
                x = absent()
    reqs.append(x)

lines = [f"{n} {m}"]
lines += [" ".join(map(str, row)) for row in a]
lines.append(str(q))
lines.append(" ".join(map(str, reqs)))
print("\n".join(lines))
