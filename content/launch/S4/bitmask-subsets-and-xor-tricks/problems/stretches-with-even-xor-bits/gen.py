# Args: seed n q vmode qmode. Prints one test: "n q", the n seal codes on 1 line, then q lines "l r".
# Size note: the stated limits are n <= 2 * 10^5, q <= 3 * 10^4 and codes below 2^30, but 2 * 10^5
# codes of 10 digits would be about 2.2 MB, far over the 900 KB input cap. So the tests with
# n = 2 * 10^5 use codes 0..9 (vmode digit) or 0 (zero) or 0..3 (tiny), and the tests with full
# 30-bit codes stop at 4 * 10^4 wagons.
# vmode (the codes):
#   rand   - random in 0..2^30 - 1
#   digit  - random in 0..9
#   tiny   - random in 0..3 (1 and 2 are odd, 0 and 3 are even)
#   zero   - every code is 0 (every stretch is even)
#   odd    - every code has an odd number of 1 bits (the stretches of odd length are odd)
#   even   - every code has an even number of 1 bits (every stretch is even)
#   carry  - codes 1 and 3 only: their sums carry a lot, their XORs do not
# qmode (the queries):
#   rand   - l <= r uniform
#   full   - every query is 0 n-1
#   long   - l in the first tenth, r in the last tenth (the most work for a slow walk)
#   short  - r - l < 5
#   single - l = r
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "rand"
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
FULL = (1 << 30) - 1


def with_parity(want):
    while True:
        x = rng.randint(0, FULL)
        if bin(x).count("1") % 2 == want:
            return x


if vmode == "rand":
    a = [rng.randint(0, FULL) for _ in range(n)]
elif vmode == "digit":
    a = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "tiny":
    a = [rng.randint(0, 3) for _ in range(n)]
elif vmode == "zero":
    a = [0] * n
elif vmode == "odd":
    a = [with_parity(1) for _ in range(n)]
elif vmode == "even":
    a = [with_parity(0) for _ in range(n)]
elif vmode == "carry":
    a = [rng.choice([1, 3]) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)


def query():
    if qmode == "full":
        return 0, n - 1
    if qmode == "long":
        return rng.randint(0, n // 10), rng.randint(n - 1 - n // 10, n - 1)
    if qmode == "short":
        l = rng.randint(0, n - 1)
        return l, min(n - 1, l + rng.randint(0, 4))
    if qmode == "single":
        x = rng.randint(0, n - 1)
        return x, x
    x, y = rng.randint(0, n - 1), rng.randint(0, n - 1)
    return min(x, y), max(x, y)


lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
