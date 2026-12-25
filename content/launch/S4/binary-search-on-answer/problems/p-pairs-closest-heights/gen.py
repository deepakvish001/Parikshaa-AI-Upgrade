# Args: seed n p hmode V [order]. Prints one test: "n p" and the n altitudes.
# Size note: the stated limits are n <= 10^5 and altitudes up to 10^9. 10^5 altitudes of 10 digits do not fit in 1 test
# under 900 KB, so the test with n = 10^5 uses altitudes up to 10^6 (7 digits), and the tests with altitudes near
# 10^9 use n <= 7 * 10^4.
# p: a number, or "max" (n // 2: as many pairs as possible), "one" (1), "quarter" (n // 4), "rand" (1..n // 2).
# hmode (the altitudes):
#   rand     - uniform in 1..V
#   dup      - only about sqrt(n) different values: many equal altitudes, answers often 0
#   clusters - about 8 tight groups spread over 1..V
#   split    - 2 groups of odd size, one near 1 and one near V: with p = n // 2 a pair must cross the gap
#   arith    - an arithmetic progression with small noise: all neighbour gaps nearly equal
#   bigfirst - small gaps everywhere except a few big ones; greedy "smallest gap first" and overlap counting go wrong
# order: "shuffle" (default), "sorted" or "reverse": the order in which the altitudes are printed.
#   shifted  - 1 lonely low satellite, then tight pairs far apart (use p = max, n odd): pairing places 1-2, 3-4, ... fails
#   zeros    - exactly p altitudes appear twice, all others once (p <= n // 2): the answer is exactly 0
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
ptok = args[2]
hmode = args[3] if len(args) > 3 else "rand"
V = int(args[4]) if len(args) > 4 else 10**9
order = args[5] if len(args) > 5 else "shuffle"
rng = random.Random(seed)

if ptok == "max":
    p = n // 2
elif ptok == "one":
    p = 1
elif ptok == "quarter":
    p = max(1, n // 4)
elif ptok == "rand":
    p = rng.randint(1, n // 2)
else:
    p = int(ptok)

h = []
if hmode == "rand":
    h = [rng.randint(1, V) for _ in range(n)]
elif hmode == "dup":
    k = max(2, int(n ** 0.5))
    vals = [rng.randint(1, V) for _ in range(k)]
    h = [rng.choice(vals) for _ in range(n)]
elif hmode == "clusters":
    centres = [rng.randint(1, V) for _ in range(8)]
    w = max(1, V // 10000)
    h = [min(V, max(1, rng.choice(centres) + rng.randint(-w, w))) for _ in range(n)]
elif hmode == "split":
    a = n // 2 if (n // 2) % 2 == 1 else n // 2 - 1
    a = max(1, a)
    b = n - a
    w = max(1, min(V // 4, 5 * n))
    h = [rng.randint(1, w) for _ in range(a)] + [rng.randint(V - w + 1, V) for _ in range(b)]
elif hmode == "arith":
    step = max(1, (V - 1) // max(1, n))
    h = [min(V, 1 + i * step + rng.randint(0, max(0, step // 10))) for i in range(n)]
elif hmode == "bigfirst":
    x = 1
    for i in range(n):
        h.append(x)
        x += rng.choice([1, 2, 3]) if rng.random() < 0.85 else rng.randint(4, 40)
    scale = max(1, (V - 1) // max(1, x))
    h = [min(V, 1 + (v - 1) * scale) for v in h]
elif hmode == "shifted":
    pairs = (n - 1) // 2
    step = max(3, (V - 1) // (pairs + 2))
    h = [1]
    for i in range(1, pairs + 1):
        x = 1 + i * step
        h += [x, x + rng.randint(0, step // 100)]
    while len(h) < n:
        h.append(1 + (pairs + 1) * step)
    h = [min(V, v) for v in h]
elif hmode == "zeros":
    vals = rng.sample(range(1, V + 1), n - p)
    h = vals + vals[:p]
else:
    raise SystemExit("unknown hmode " + hmode)

if order == "sorted":
    h.sort()
elif order == "reverse":
    h.sort(reverse=True)
else:
    rng.shuffle(h)
sys.stdout.write(f"{n} {p}\n" + " ".join(map(str, h)) + "\n")
