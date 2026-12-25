# Args: seed n span mode [x]. Prints one test: "n k", then the n sorted pole positions p[1..n] in mm.
# Size note: the stated limits are n <= 10^5 and positions up to 2 * 10^9, but 10^5 positions of 10 digits
# would be about 1.1 MB, over the 900 KB cap. So the tests with n = 10^5 use span <= 10^6 (7 digits), and
# the tests with positions near 2 * 10^9 have at most 7 * 10^4 poles, or keep most poles small (farlast).
# mode (positions random distinct in 0..span unless said otherwise):
#   rand    - k random from 0 to the count needed for gap 1 (spread on a log scale)
#   tight   - k = the exact count needed for a largest gap of x (x random if not given)
#   k0      - k = 0: no new poles, the answer is the largest gap
#   kbig    - k at least the count for gap 1 (up to 2 * 10^9): the answer is 1
#   even    - equal gaps of span // (n - 1), k a multiple of n - 1: gaps divide evenly (catches g / x)
#   farlast - poles at 0, 1, ..., n - 2 and the last one at span: 1 huge gap at the end; k = x (default 0)
#   thirds  - every gap is 3 * g, k = 2 * (n - 1): the answer is g (halving the longest gap again and again fails)
#   short   - k = 1 less than the count needed for a largest gap of x (x random if not given)
#   almost  - k = 1 less than the count for gap 1: the answer is 2
import random
import sys

args = sys.stdin.readline().split()
seed, n, span = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
xg = int(args[4]) if len(args) > 4 else -1
rng = random.Random(seed)
KMAX = 2 * 10**9


def need(p, x):
    return sum((p[i + 1] - p[i] - 1) // x for i in range(len(p) - 1))


if mode == "even":
    g = span // (n - 1)
    p = [i * g for i in range(n)]
elif mode == "farlast":
    p = list(range(n - 1)) + [span]
elif mode == "thirds":
    g = max(1, span // (3 * (n - 1)))
    p = [3 * i * g for i in range(n)]
else:
    p = sorted(rng.sample(range(span + 1), n))

full = need(p, 1)
if mode == "rand":
    k = int(round((full + 1) ** rng.random())) - 1
elif mode == "tight":
    mg = max(p[i + 1] - p[i] for i in range(n - 1))
    x = xg if xg > 0 else rng.randint(1, mg)
    k = need(p, x)
elif mode == "k0":
    k = 0
elif mode == "kbig":
    k = rng.randint(full, max(full, min(KMAX, 2 * full + 5)))
elif mode == "even":
    c = xg if xg > 0 else rng.randint(2, 6)   # cut every gap into c equal parts
    k = (n - 1) * (c - 1)
elif mode == "farlast":
    k = max(0, xg)
elif mode == "thirds":
    k = 2 * (n - 1)
elif mode == "short":
    mg = max(p[i + 1] - p[i] for i in range(n - 1))
    x = xg if xg > 0 else rng.randint(1, max(1, mg // 2))
    k = need(p, x) - 1
elif mode == "almost":
    k = full - 1
else:
    raise SystemExit("unknown mode " + mode)
k = max(0, min(KMAX, k))
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, p)) + "\n")
