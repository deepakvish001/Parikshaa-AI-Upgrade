# Generator for best-stretch-one-deletion. stdin: one line "seed n mode".
# Every stated limit fits in one test: 10^5 scores of up to 7 bytes ("-10000 ") are about 700 KB.
# mode (the scores):
#   rand   - random in -10^4..10^4
#   digit  - random in -9..9
#   neg    - every score negative, -10^4..-1 (the answer is the largest single score)
#   pos    - every score positive, 1..10^4 (the answer is the whole concert, nothing dropped)
#   max    - every score 10^4 (the largest answer, 10^9)
#   min    - every score -10^4 (the smallest answer, -10^4)
#   zero   - every score 0
#   holes  - good runs of 1..6 positive songs, split by 1 bad song (sometimes 2): dropping 1 bad
#            song joins 2 runs, and the best block is rarely the block that a plain Kadane finds
#   dip    - mostly bad songs with a few good ones, so the answer joins 2 good songs across 1 bad one
#   wide   - 2 big runs far apart, joined by 1 very bad song, with many medium runs elsewhere
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
V = 10**4

if mode == "rand":
    a = [rng.randint(-V, V) for _ in range(n)]
elif mode == "digit":
    a = [rng.randint(-9, 9) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-V, -1) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, V) for _ in range(n)]
elif mode == "max":
    a = [V] * n
elif mode == "min":
    a = [-V] * n
elif mode == "zero":
    a = [0] * n
elif mode == "holes":
    a = []
    while len(a) < n:
        a += [rng.randint(1, 3000) for _ in range(rng.randint(1, 6))]
        a += [rng.randint(-V, -2000) for _ in range(1 if rng.random() < 0.7 else 2)]
    a = a[:n]
elif mode == "dip":
    a = [rng.randint(1, V) if rng.random() < 0.05 else rng.randint(-V, -1) for _ in range(n)]
elif mode == "wide":
    a = [rng.randint(-200, 150) for _ in range(n)]
    if n >= 5:
        m = n // 2
        a[m] = -V
        for j in range(max(0, m - 3), m):
            a[j] = V
        for j in range(m + 1, min(n, m + 4)):
            a[j] = V
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
