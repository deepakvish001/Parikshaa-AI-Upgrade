# Args: seed n hmax hmode B. Prints one test: "n B", then the n section heights h[1..n].
# Size note: the stated limits are n <= 10^5 and h[i] <= 10^9, but 10^5 heights of 10 digits are
# about 1.1 MB, over the 900 KB input cap. So the tests with n = 10^5 use heights up to 10^6
# (7 digits), and the tests with heights near 10^9 stop at n = 7 * 10^4.
# hmode (the heights, each in 1..hmax):
#   rand   - uniform in 1..hmax
#   same   - every section is hmax
#   spread - most sections are tall (near hmax), about 1 in 50 is low (1..hmax/100)
#   low    - most sections are low (1..hmax/100), about 1 in 50 is tall (near hmax)
#   ramp   - heights rise evenly from 1 to hmax along the bandh
import random
import sys

args = sys.stdin.readline().split()
seed, n, hmax = int(args[0]), int(args[1]), int(args[2])
hmode = args[3] if len(args) > 3 else "rand"
B = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)

if hmode == "rand":
    h = [rng.randint(1, hmax) for _ in range(n)]
elif hmode == "same":
    h = [hmax] * n
elif hmode == "spread":
    h = [rng.randint(1, max(1, hmax // 100)) if rng.random() < 0.02 else rng.randint(max(1, hmax - hmax // 10), hmax) for _ in range(n)]
elif hmode == "low":
    h = [rng.randint(max(1, hmax - hmax // 10), hmax) if rng.random() < 0.02 else rng.randint(1, max(1, hmax // 100)) for _ in range(n)]
elif hmode == "ramp":
    h = [1 + (hmax - 1) * i // max(1, n - 1) for i in range(n)]
    rng.shuffle(h)
else:
    raise SystemExit("unknown hmode " + hmode)

sys.stdout.write(f"{n} {B}\n" + " ".join(map(str, h)) + "\n")
