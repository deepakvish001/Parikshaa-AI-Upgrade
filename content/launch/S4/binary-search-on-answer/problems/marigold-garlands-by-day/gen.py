# Args: seed n m k bmode B. Prints one test: "n m k", then the n bloom days b[1..n] in 1..B.
# Size note: the stated limits are n <= 10^5 and b[i] <= 10^9, but 10^5 days of 10 digits would be
# about 1.1 MB, over the 900 KB input cap. So the tests with n = 10^5 use days up to 10^5 (at most
# 6 digits), and the tests with days up to 10^9 stop at n = 7 * 10^4.
# m: the number of garlands; 0 means m = n // k (the most that can ever be made),
#    -1 means m = n // k + 1 (one too many: the answer is -1). k above n is cut to n.
# bmode:
#   rand   - uniform in 1..B
#   perm   - n different days: a shuffle of B - n + 1 .. B (needs B >= n)
#   inc    - rand, sorted increasing (plants open from left to right)
#   dec    - rand, sorted decreasing
#   same   - every plant opens on the same day
#   gaps   - every k-th plant opens on day B, the others early: open flowers are many but broken up
#   blocks - runs of 1..2k plants that share a day
#   runs   - runs of k..3k-1 early flowers, 1 plant of day B between them. With m = 0 here, m is exactly what
#            the early runs give (answer = the last early day; fixed blocks of k print B, overlaps print less)
#   runs1  - the same, but m is 1 more than the early runs give
import random
import sys

args = sys.stdin.readline().split()
seed, n, m, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
bmode = args[4] if len(args) > 4 else "rand"
B = int(args[5]) if len(args) > 5 else 10**9
rng = random.Random(seed)
k = min(k, n)
if m == 0:
    m = n // k
elif m == -1:
    m = n // k + 1

if bmode in ("rand", "inc", "dec"):
    b = [rng.randint(1, B) for _ in range(n)]
    if bmode == "inc":
        b.sort()
    elif bmode == "dec":
        b.sort(reverse=True)
elif bmode == "perm":
    b = list(range(B - n + 1, B + 1))
    rng.shuffle(b)
elif bmode == "same":
    v = rng.randint(1, B)
    b = [v] * n
elif bmode == "gaps":
    b = [B if (i + 1) % k == 0 else rng.randint(1, max(1, B // 10)) for i in range(n)]
elif bmode == "blocks":
    b = []
    while len(b) < n:
        v = rng.randint(1, B)
        b += [v] * rng.randint(1, 2 * k)
    b = b[:n]
elif bmode in ("runs", "runs1"):
    b, made = [], 0
    while len(b) < n:
        size = min(rng.randint(k, 3 * k - 1), n - len(b))
        b += [rng.randint(1, max(1, B // 2)) for _ in range(size)]
        made += size // k
        if len(b) < n:
            b.append(B)
    m = max(1, made + (1 if bmode == "runs1" else 0))
else:
    raise SystemExit("unknown bmode " + bmode)
sys.stdout.write(f"{n} {m} {k}\n" + " ".join(map(str, b)) + "\n")
