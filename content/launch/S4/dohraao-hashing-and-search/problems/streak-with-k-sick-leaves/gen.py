# Args: seed n D k mode. Prints one test: "n k", then the n present days (in no order, with repeats).
# k = -1 means k = 10^9.
# Size note: the stated limits are n <= 2 * 10^5 and days up to 10^9, but 2 * 10^5 days of 10 digits
# are far over the 900 KB input cap. So the tests with n = 2 * 10^5 use days up to 999 (many
# repeats), and the tests with days near 10^9 stop at n = 7 * 10^4.
# mode (the present days, from 1..D):
#   uni   - n days uniform in 1..D
#   rep   - about n / 2 different days, each written 1 to 3 times
#   runs  - short runs of consecutive days with random gaps of 1 to 6 missing days between them
#   top   - days uniform in D - 3n .. D (the largest day numbers)
#   tail  - sparse days first (gaps of 2 to 5), then an almost solid block of n / 3 days at the very end
#           (D is not used): the best window is the last one
#   perm  - n different days chosen from 1..D (D >= n), no repeats: the most distinct days per byte
import random
import sys

args = sys.stdin.readline().split()
seed, n, D, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "uni"
rng = random.Random(seed)
if k < 0:
    k = 10**9

if mode == "uni":
    days = [rng.randint(1, D) for _ in range(n)]
elif mode == "rep":
    pool = [rng.randint(1, D) for _ in range(max(1, n // 2))]
    days = []
    while len(days) < n:
        days.extend([rng.choice(pool)] * rng.randint(1, 3))
    days = days[:n]
elif mode == "runs":
    days, cur = [], rng.randint(1, 5)
    while len(days) < n:
        for _ in range(rng.randint(1, 8)):
            if cur <= D:
                days.append(cur)
            cur += 1
        cur += rng.randint(1, 6)
        if cur > D:
            cur = rng.randint(1, D)
    days = days[:n]
elif mode == "top":
    days = [rng.randint(max(1, D - 3 * n), D) for _ in range(n)]
elif mode == "tail":
    days, cur = [], rng.randint(1, 5)
    block = max(1, n // 3)
    for _ in range(n - block):
        days.append(cur)
        cur += rng.randint(3, 6)
    for _ in range(block):
        days.append(cur)
        cur += 2 if rng.random() < 0.002 else 1
elif mode == "perm":
    days = rng.sample(range(1, D + 1), n)
else:
    raise SystemExit("unknown mode " + mode)
rng.shuffle(days)
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, days)) + "\n")
