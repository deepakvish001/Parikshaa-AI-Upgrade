# Args: seed n vmax mode. Prints one test: "n", then the n item codes on 1 line.
# Size note: the stated limits are n <= 2 * 10^5 and codes up to 10^9, but 2 * 10^5 codes of 10 digits
# would be about 2.2 MB of input (and as much output), far over the 900 KB cap. So the tests with n near
# 2 * 10^5 use codes up to about 999 (4 bytes each), and the tests with codes near 10^9 stop at about
# 7.5 * 10^4 slips.
# mode (the codes, all in 1..vmax):
#   rand     - uniform in 1..vmax
#   pool     - drawn from about 6 random codes: few groups, big counts
#   same     - every slip has the same code
#   distinct - all codes different (needs vmax >= n): the answer is the codes in increasing order
#   eqcount  - about sqrt(n) codes, each with the same count (+1 for a few): long runs of ties by count
#   strtie   - codes like 5, 9, 10, 50, 99, 100, ... with equal counts: string order differs from number order
#   stairs   - code v appears about v times for small v, shuffled: the larger code is the more frequent one
#   skew     - 1 code on about half the slips, the rest uniform
#   backties - about sqrt(n) codes with equal counts, in blocks from the largest code to the smallest
#              (catches breaking a tie by first appearance)
#   nearcount - the larger half of the codes has 1 slip more than the smaller half (catches a combined
#              sort key that lets the code outweigh the count)
import random
import sys

args = sys.stdin.readline().split()
seed, n, vmax = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(1, vmax) for _ in range(n)]
elif mode == "pool":
    pool = [rng.randint(1, vmax) for _ in range(6)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    v = rng.randint(1, vmax)
    a = [v] * n
elif mode == "distinct":
    a = rng.sample(range(1, vmax + 1), n)
elif mode == "eqcount":
    g = max(1, int(n ** 0.5))
    codes = rng.sample(range(1, vmax + 1), g)
    a = [codes[i % g] for i in range(n)]
    rng.shuffle(a)
elif mode == "strtie":
    base = [v for v in [1, 2, 5, 9, 10, 11, 19, 20, 50, 99, 100, 101, 199, 500, 999, 1000, 9999, 10000, 99999,
                        100000, 999999, 1000000, 99999999, 100000000, 999999999, 1000000000] if v <= vmax]
    a = [base[i % len(base)] for i in range(n)]
    rng.shuffle(a)
elif mode == "stairs":
    a = []
    v = 1
    while len(a) < n:
        a.extend([min(v, vmax)] * min(v, n - len(a)))
        v += 1
    rng.shuffle(a)
elif mode == "skew":
    hot = rng.randint(1, vmax)
    a = [hot if rng.random() < 0.5 else rng.randint(1, vmax) for _ in range(n)]
elif mode == "backties":
    g = min(vmax, max(1, int(n ** 0.5)))
    codes = sorted(rng.sample(range(1, vmax + 1), g), reverse=True)
    a = [codes[i * g // n] for i in range(n)]
elif mode == "nearcount":
    g = min(vmax, max(2, int(n ** 0.5) // 2 * 2))
    codes = sorted(rng.sample(range(1, vmax + 1), g))
    c = n // g
    a = []
    for i, code in enumerate(codes):
        a += [code] * (c + (1 if i >= g // 2 else 0))
    a = a[:n]
    a += [codes[-1]] * (n - len(a))
    rng.shuffle(a)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
