# Args: seed n vmax mode. Prints one test: "n", then the n seed weights on 1 line.
# Size note: the stated limits are n <= 2 * 10^5 and weights up to 10^9, but 2 * 10^5 weights of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use weights up to
# about 999 (4 bytes each), and the tests with weights near 10^9 stop at about 7.5 * 10^4 weights.
# mode (the weights, all in 0..vmax):
#   rand    - uniform in 0..vmax
#   dup     - drawn from a small pool of about 10 values: many repeats
#   same    - every weight is the same value (the answer is 0)
#   sorted  - uniform, then sorted ascending
#   desc    - uniform, then sorted descending
#   even    - evenly spaced lo, lo + d, lo + 2d, ... shuffled: every bucket holds exactly 1 weight
#   cluster - 2 tight clusters at the 2 ends of 0..vmax: 1 huge gap in the middle, over many empty buckets
#   onegap  - dense uniform weights in 0..vmax/2, plus 1 weight at vmax
#   spikes  - mostly 1 repeated value with a few random weights: most buckets are empty
#   ends    - only the values 0 and vmax, in random order
#   zigzag  - small, large, small, large ...: neighbours in input order are far apart
#   lowgap  - 1 weight at 0, the rest in the upper half: the widest gap is the very first one
#   nearly  - evenly spaced weights where exactly 1 gap is 1 wider (catches estimating from the
#             bucket width or from smallest-to-smallest of the buckets)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(0, vmax) for _ in range(n)]
elif mode == "dup":
    pool = [rng.randint(0, vmax) for _ in range(10)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    v = rng.randint(0, vmax)
    a = [v] * n
elif mode == "sorted":
    a = sorted(rng.randint(0, vmax) for _ in range(n))
elif mode == "desc":
    a = sorted((rng.randint(0, vmax) for _ in range(n)), reverse=True)
elif mode == "even":
    d = max(1, vmax // max(1, n))
    lo = rng.randint(0, max(0, vmax - d * (n - 1)))
    a = [lo + d * i for i in range(n)]
    rng.shuffle(a)
elif mode == "cluster":
    w = max(1, vmax // 1000)
    a = [rng.randint(0, w) if rng.random() < 0.5 else rng.randint(vmax - w, vmax) for _ in range(n)]
elif mode == "onegap":
    a = [rng.randint(0, vmax // 2) for _ in range(n - 1)] + [vmax]
    rng.shuffle(a)
elif mode == "spikes":
    v = rng.randint(0, vmax)
    a = [v if rng.random() < 0.9 else rng.randint(0, vmax) for _ in range(n)]
elif mode == "ends":
    a = [0 if rng.random() < 0.5 else vmax for _ in range(n)]
elif mode == "zigzag":
    a = [rng.randint(0, vmax // 10) if i % 2 == 0 else rng.randint(vmax - vmax // 10, vmax) for i in range(n)]
elif mode == "lowgap":
    a = [rng.randint(vmax - vmax // 2, vmax) for _ in range(n - 1)] + [0]
    rng.shuffle(a)
elif mode == "nearly":
    k = max(1, min(n, vmax))
    d = max(1, (vmax - 1) // max(1, k - 1))
    j = rng.randint(1, max(1, k - 1))
    pts = [d * i + (1 if i >= j else 0) for i in range(k)]
    a = pts + [rng.choice(pts) for _ in range(n - k)]
    rng.shuffle(a)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
