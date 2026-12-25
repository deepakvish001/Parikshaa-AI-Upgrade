# Args: seed n q vmode qmode. Prints one test: "n q", the n station codes a[1..n], then q lines "l r".
# Size note: the stated limits are n, q <= 10^5 and a[i] <= 1000000006, but a test at all 3 limits at once
# would be far over the 900 KB input cap (10^5 codes of 10 digits are already 1.1 MB). So the tests with
# n = 10^5 use 1-digit codes (vmode digit), the tests with 10-digit codes stop at n = 5 * 10^4, and the
# tests with q = 10^5 use a small n so that "l r" stays short.
# vmode (the station codes):
#   digit - random in 1..9
#   small - random in 1..1000
#   big   - random in 1..1000000006
#   max   - every code is 1000000006 (that is -1 modulo M)
#   one   - every code is 1
#   two   - every code is 2 (the product is a power of 2)
#   pairs - codes come in pairs x, x^(-1): every even prefix product is 1 modulo M, though the true product is huge
#   mix   - mostly big, some 1 and some 1000000006
# qmode (the queries):
#   rand   - l <= r uniform
#   full   - every query is 1 n
#   wide   - l in the first tenth, r in the last tenth (the most work for a slow loop)
#   single - l = r
#   first  - l = 1
#   short  - r - l < 5
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "big"
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
M = 1000000007

if vmode == "digit":
    a = [rng.randint(1, 9) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(1, 1000) for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(1, M - 1) for _ in range(n)]
elif vmode == "max":
    a = [M - 1] * n
elif vmode == "one":
    a = [1] * n
elif vmode == "two":
    a = [2] * n
elif vmode == "pairs":
    a = []
    while len(a) < n:
        x = rng.randint(2, M - 2)
        a += [x, pow(x, M - 2, M)]
    a = a[:n]
elif vmode == "mix":
    a = [rng.choice([1, M - 1]) if rng.random() < 0.2 else rng.randint(1, M - 1) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)


def query():
    if qmode == "full":
        return 1, n
    if qmode == "wide":
        t = max(1, n // 10)
        return rng.randint(1, t), rng.randint(n - t + 1, n)
    if qmode == "single":
        x = rng.randint(1, n)
        return x, x
    if qmode == "first":
        return 1, rng.randint(1, n)
    if qmode == "short":
        l = rng.randint(1, n)
        return l, min(n, l + rng.randint(0, 4))
    x, y = rng.randint(1, n), rng.randint(1, n)
    return min(x, y), max(x, y)


lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
