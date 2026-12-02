# Args: seed g mode vmax cmax kmode. Prints one test: "g k", then g lines "reading count".
# Size note: the stated limits are g <= 2 * 10^5, |reading| <= 10^9 and count <= 10^9, but 2 * 10^5 lines
# of 2 ten-digit numbers would be about 4.4 MB, far over the 900 KB input cap. So the tests with g near
# 2 * 10^5 use readings and counts of 1 digit, the tests with about 10^5 groups use 3-digit readings, and
# the tests with 10-digit readings or counts have at most a few thousand groups.
# mode (the groups, in random order; the same reading can appear on several lines):
#   rand    - readings uniform in -vmax..vmax, counts uniform in 1..cmax
#   pos     - readings uniform in 0..vmax
#   cluster - readings around a few random centres, plus a few far outliers
#   extreme - readings -vmax and vmax plus random ones (the largest spread)
#   same    - every reading is the same: the answer is 0
# kmode (how many readings are removed, with N = sum of counts):
#   zero  - k = 0
#   small - k random in 0..N/10
#   half  - k random in N/3..2N/3
#   big   - k random in 0.9N..N-1
#   one   - k = N - 1 (keep 1 reading)
#   rand  - k random in 0..N-1
import random
import sys

args = sys.stdin.readline().split()
seed, g = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
vmax = int(args[3]) if len(args) > 3 else 100
cmax = int(args[4]) if len(args) > 4 else 5
kmode = args[5] if len(args) > 5 else "rand"
rng = random.Random(seed)

if mode == "rand":
    vals = [rng.randint(-vmax, vmax) for _ in range(g)]
elif mode == "pos":
    vals = [rng.randint(0, vmax) for _ in range(g)]
elif mode == "cluster":
    centres = [rng.randint(-vmax, vmax) for _ in range(rng.randint(1, 4))]
    spread = max(1, vmax // 50)
    vals = []
    for _ in range(g):
        if rng.randint(1, 20) == 1:
            vals.append(rng.choice([-vmax, vmax, rng.randint(-vmax, vmax)]))
        else:
            c = rng.choice(centres)
            vals.append(max(-vmax, min(vmax, c + rng.randint(-spread, spread))))
elif mode == "extreme":
    vals = [rng.choice([-vmax, vmax]) if t < 2 else rng.randint(-vmax, vmax) for t in range(g)]
    vals[0], vals[-1] = -vmax, vmax
elif mode == "same":
    x = rng.randint(-vmax, vmax)
    vals = [x] * g
else:
    raise SystemExit("unknown mode " + mode)

cnts = [rng.randint(1, cmax) for _ in range(g)]
order = list(range(g))
rng.shuffle(order)
N = sum(cnts)
if kmode == "zero":
    k = 0
elif kmode == "small":
    k = rng.randint(0, N // 10)
elif kmode == "half":
    k = rng.randint(N // 3, (2 * N) // 3)
elif kmode == "big":
    k = rng.randint(min(N - 1, (9 * N) // 10), N - 1)
elif kmode == "one":
    k = N - 1
else:
    k = rng.randint(0, N - 1)
k = max(0, min(k, N - 1))
lines = [f"{g} {k}"] + [f"{vals[t]} {cnts[t]}" for t in order]
sys.stdout.write("\n".join(lines) + "\n")
