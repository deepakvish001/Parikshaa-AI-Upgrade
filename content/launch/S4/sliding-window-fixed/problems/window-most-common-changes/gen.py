# Args: seed n k mode m. Prints one test: "n k", then the n tile colours c[1..n].
# k = 0 means k = n // 2.
# Size note: the stated limits are n <= 2 * 10^5 and colour ids up to 10^9, but 2 * 10^5 ids of
# 10 digits would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near
# 2 * 10^5 use ids of at most 3 digits (m <= 999), and the tests with ids near 10^9 (mode big)
# stop at about 8 * 10^4 tiles.
# mode (the colours):
#   rand    - uniform in 1..m
#   big     - m different random ids in 1..10^9, each tile picks one of them
#   blocks  - runs of one colour (length 1..12), the colour of each run uniform in 1..m
#   cycle   - 1, 2, ..., m, 1, 2, ...: every colour is equally common
#   peak    - uniform in 1..m, plus 1 stretch of about 2k tiles where colour 1 is very common;
#             the best window sits there, and once colour 1 leaves, the largest count must go down
#   skew    - colour 1 with chance 1/3, else uniform in 2..m
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
m = int(args[4]) if len(args) > 4 else 10
rng = random.Random(seed)
if k == 0:
    k = max(1, n // 2)

if mode == "rand":
    a = [rng.randint(1, m) for _ in range(n)]
elif mode == "big":
    pool = rng.sample(range(1, 10**9 + 1), m)
    pool[0] = 10**9
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "blocks":
    a = []
    while len(a) < n:
        a += [rng.randint(1, m)] * rng.randint(1, 12)
    a = a[:n]
elif mode == "cycle":
    a = [i % m + 1 for i in range(n)]
elif mode == "peak":
    a = [rng.randint(2, max(2, m)) for _ in range(n)]
    ln = min(n, 2 * k)
    st = rng.randint(0, n - ln)
    for i in range(st, st + ln):
        if rng.random() < 0.7:
            a[i] = 1
elif mode == "skew":
    a = [1 if rng.random() < 1 / 3 else rng.randint(2, max(2, m)) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
