# Args: seed n kmode mode [maxv]. Prints one test: "n k", then the n crop codes.
# The stated limits (n <= 10^5, crop codes up to 10^5) fit the 900 KB cap: 10^5 codes of 6 digits
# plus spaces are about 700 KB.
# kmode (how k is chosen, D = the number of different crops in the row):
#   a number - that k (capped at n)
#   all      - k = D: the window must hold every crop of the row
#   over     - k = D + 1 (capped at n): no window exists, so the answer is -1 (when D = n, k = n and
#              the answer is n)
#   half     - k = max(1, D // 2)
#   rand     - k random in 1..D
# mode (the crop codes):
#   rand     - random in 1..maxv
#   top      - random in maxv'..10^5 with the code 10^5 used at least once (catches a count array
#              of size 10^5)
#   runs     - long runs of 1 crop (the window must drop many repeats at its left end)
#   rareends - crop 1 only in the first and the last field, the rest random in 2..maxv: with k = D
#              the only valid window is the whole row, and a restart-per-start walk goes to the end
#   rare     - small crops 1..maxv everywhere, plus a few crops above maxv once each near both ends
#   perm     - every field a different crop
#   same     - every field the same crop
#   wave     - 1 2 3 .. maxv 1 2 3 .. (every window of maxv fields holds maxv crops)
#   lastfit  - crop 1 everywhere, then crops 2..maxv once each at the very end: with k = D the
#              answer is maxv and only the window ending at the last field gives it
#   block    - random crops 1..maxv-1, plus 1 compact block of all of 1..maxv somewhere in the
#              second half: with k = D a short window appears late, after longer ones
import random
import sys

args = sys.stdin.readline().split()
seed, n, kmode, mode = int(args[0]), int(args[1]), args[2], args[3]
maxv = int(args[4]) if len(args) > 4 else 100000
rng = random.Random(seed)
TOP = 100000

if mode == "rand":
    a = [rng.randint(1, maxv) for _ in range(n)]
elif mode == "top":
    a = [rng.randint(TOP - maxv + 1, TOP) for _ in range(n)]
    a[rng.randrange(n)] = TOP
elif mode == "runs":
    a = []
    while len(a) < n:
        a += [rng.randint(1, maxv)] * rng.randint(1, max(1, n // 8))
    a = a[:n]
elif mode == "rareends":
    a = [rng.randint(2, max(2, maxv)) for _ in range(n)]
    a[0] = 1
    a[-1] = 1
elif mode == "rare":
    a = [rng.randint(1, maxv) for _ in range(n)]
    extra = max(1, min(5, n // 4))
    for t in range(extra):
        p = rng.randint(0, max(0, n // 20)) if t % 2 == 0 else rng.randint(n - 1 - n // 20, n - 1)
        a[p] = maxv + 1 + t
elif mode == "perm":
    a = rng.sample(range(1, TOP + 1), n)
elif mode == "same":
    a = [rng.randint(1, maxv)] * n
elif mode == "wave":
    a = [i % maxv + 1 for i in range(n)]
elif mode == "lastfit":
    m = max(2, min(maxv, n))
    a = [1] * (n - m + 1) + rng.sample(range(2, m + 1), m - 1)
elif mode == "block":
    m = max(2, min(maxv, n))
    a = [rng.randint(1, m - 1) for _ in range(n)]
    p = rng.randint(min(n // 2, n - m), n - m)
    a[p:p + m] = rng.sample(range(1, m + 1), m)
else:
    raise SystemExit("unknown mode " + mode)

D = len(set(a))
if kmode == "all":
    k = D
elif kmode == "over":
    k = min(n, D + 1)
elif kmode == "half":
    k = max(1, D // 2)
elif kmode == "rand":
    k = rng.randint(1, D)
else:
    k = min(n, int(kmode))
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
