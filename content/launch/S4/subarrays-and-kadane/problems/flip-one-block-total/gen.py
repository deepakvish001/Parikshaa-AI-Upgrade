# Generator for flip-one-block-total. stdin: one line "seed n mode [V]", V = the largest |a[i]| (default 9).
# Size note: the stated limits (n = 2 * 10^5 and |a[i]| = 10^9) cannot be reached in one test under 900 KB,
# because "-1000000000 " is 12 bytes. So the tests with n near 2 * 10^5 use short numbers (V = 9 or 999), and
# the tests with |a[i]| up to 10^9 stop at n = 70000 (at most 840 KB). Those still push the totals to about
# 7 * 10^13, far past 2^31 - 1.
# mode (the entries):
#   rand   - random in -V..V
#   pos    - every entry positive, 1..V (the best is to flip nothing)
#   neg    - every entry negative, -V..-1 (the best is to flip everything)
#   allmin - every entry -V
#   allmax - every entry V
#   zero   - every entry 0
#   block  - positive entries, one long block of mostly negative entries (a few small positives inside),
#            and 1 single entry of -V far from it: the best flip is the long block, not the single entry
#   wave   - +V, -V, +V, -V, ...
#   mixed  - mostly positive, with short negative runs that are broken by 1 positive entry
#   tail   - positive entries, and the best block to turn over is the last tenth, up to the very last
#            entry (catches loops that stop 1 short)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
V = int(args[3]) if len(args) > 3 else 9
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(-V, V) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, V) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-V, -1) for _ in range(n)]
elif mode == "allmin":
    a = [-V] * n
elif mode == "allmax":
    a = [V] * n
elif mode == "zero":
    a = [0] * n
elif mode == "block":
    a = [rng.randint(1, V) for _ in range(n)]
    if n >= 6:
        lo = n // 3
        hi = min(n - 2, lo + max(2, n // 3))
        for j in range(lo, hi):
            a[j] = rng.randint(1, max(1, V // 4)) if rng.random() < 0.15 else rng.randint(-V, -1)
        a[rng.randint(0, max(0, lo - 2))] = -V
elif mode == "wave":
    a = [V if i % 2 == 0 else -V for i in range(n)]
elif mode == "mixed":
    a = []
    while len(a) < n:
        a += [rng.randint(1, V) for _ in range(rng.randint(1, 5))]
        a += [rng.randint(-V, -1) for _ in range(rng.randint(1, 4))]
        a += [rng.randint(1, max(1, V // 3))]
    a = a[:n]
elif mode == "tail":
    a = [rng.randint(1, V) for _ in range(n)]
    for j in range(n - max(1, n // 10), n):
        a[j] = rng.randint(-V, -1)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
