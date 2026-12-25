# Args: seed n q amode V kmode K. Prints one test: "n q", n marks in 0..V, then q budgets in 0..K.
# n must be odd.
# Size note: the stated limits are n <= 199999 marks up to 10^9 and q <= 10^4 budgets up to 10^18. 199999 marks of 10
# digits do not fit in 1 test under 900 KB, so the test with n = 199999 uses marks of at most 2 digits and few
# budgets; the tests with marks near 10^9 have n <= 50001, and tests with q = 10^4 budgets of 19 digits keep the
# marks short or n near 5 * 10^4.
# amode (the marks):
#   rand     - uniform in 0..V
#   equal    - every mark is V (V = 0 gives a class of zeros)
#   spread   - distinct marks spread evenly over 0..V
#   lowhigh  - the lower half near 0, the upper half near V: lifting the median means lifting it past nothing
#   steps    - a few big jumps in the upper half: the cost changes slope at each jump
# kmode (the budgets):
#   rand     - uniform in 0..K
#   big      - uniform in K/2..K
#   small    - uniform in 0..min(K, 1000)
#   zero     - every budget is 0
#   mixed    - a mix of 0, tiny, random and K itself
#   exact    - each budget is the exact cost of some median x, or 1 less (off-by-one checks)
import random
import sys
from bisect import bisect_left

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
amode = args[3] if len(args) > 3 else "rand"
V = int(args[4]) if len(args) > 4 else 10**9
kmode = args[5] if len(args) > 5 else "rand"
K = int(args[6]) if len(args) > 6 else 10**18
rng = random.Random(seed)
assert n % 2 == 1

if amode == "rand":
    a = [rng.randint(0, V) for _ in range(n)]
elif amode == "equal":
    a = [V] * n
elif amode == "spread":
    a = [V * i // max(1, n - 1) for i in range(n)]
    rng.shuffle(a)
elif amode == "lowhigh":
    a = [rng.randint(0, max(0, V // 1000)) for _ in range(n // 2)] + [rng.randint(V - V // 10, V) for _ in range(n - n // 2)]
    rng.shuffle(a)
elif amode == "steps":
    levels = sorted(rng.randint(0, V) for _ in range(5))
    a = [rng.choice(levels) for _ in range(n)]
else:
    raise SystemExit("unknown amode " + amode)


def budget():
    if kmode == "rand":
        return rng.randint(0, K)
    if kmode == "big":
        return rng.randint(K // 2, K)
    if kmode == "small":
        return rng.randint(0, min(K, 1000))
    if kmode == "zero":
        return 0
    if kmode == "mixed":
        r = rng.random()
        if r < 0.2:
            return 0
        if r < 0.4:
            return rng.randint(0, 10)
        if r < 0.6:
            return K
        return rng.randint(0, K)
    raise SystemExit("unknown kmode " + kmode)


if kmode == "exact":
    up = sorted(a)[n // 2:]
    pre = [0]
    for v in up:
        pre.append(pre[-1] + v)

    def budget():
        x = rng.randint(up[0], up[-1] + 1000)
        c = bisect_left(up, x)
        return min(10**18, max(0, c * x - pre[c] - rng.randint(0, 1)))


ks = [budget() for _ in range(q)]
sys.stdout.write(f"{n} {q}\n" + " ".join(map(str, a)) + "\n" + "\n".join(map(str, ks)) + "\n")
