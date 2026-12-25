# Args: seed n q vmode qmode. Prints one test: "n q", the n amounts a[1..n], then q lines "l r".
# Size note: the stated limits are n <= 10^5, q <= 10^5 and a[i] <= 10^9, but a test at all 3 limits at
# once would be far over the 900 KB input cap. So the tests with n = 10^5 use 1-digit amounts (vmode digit)
# and at most 5 * 10^4 queries, the tests with 10-digit amounts on every farmer stop at about 4 * 10^4
# farmers, and the output (up to 11 bytes a line) also has to fit: the test with q = 10^5 uses a small n and
# l = r with 1-digit amounts, so every answer is 1 digit, and the tests with 10-digit answers stop at 85000 lines.
# vmode (the amounts):
#   digit - random in 0..9
#   small - random in 0..100
#   big   - random in 0..10^9
#   max   - every amount is 10^9 (the prefix sums wrap around 1000000007 again and again)
#   zero  - every amount is 0
#   mixed - 10^9, 0 and random amounts mixed
# qmode (the queries):
#   rand   - l <= r uniform
#   full   - every query is 1 n
#   late   - l in the first tenth, r in the last tenth (the most work for a per-query sum)
#   single - l = r
#   short  - r - l < 5
#   first  - l = 1
#   wrap   - mostly queries where the prefix remainder at r is below the one at l - 1 (the difference is negative)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
V = 10**9

if vmode == "digit":
    a = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "small":
    a = [rng.randint(0, 100) for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(0, V) for _ in range(n)]
elif vmode == "max":
    a = [V] * n
elif vmode == "zero":
    a = [0] * n
elif vmode == "mixed":
    a = [rng.choice([V, 0, rng.randint(0, V)]) for _ in range(n)]
else:
    raise SystemExit("unknown vmode " + vmode)


pre = [0]
for x in a:
    pre.append((pre[-1] + x) % 1000000007)


def query():
    if qmode == "wrap":
        for _ in range(40):
            l, r = sorted((rng.randint(1, n), rng.randint(1, n)))
            if pre[r] < pre[l - 1]:
                break
        return l, r
    if qmode == "full":
        return 1, n
    if qmode == "late":
        return rng.randint(1, max(1, n // 10)), rng.randint(max(1, n - n // 10), n)
    if qmode == "single":
        x = rng.randint(1, n)
        return x, x
    if qmode == "short":
        l = rng.randint(1, n)
        return l, min(n, l + rng.randint(0, 4))
    if qmode == "first":
        return 1, rng.randint(1, n)
    x, y = rng.randint(1, n), rng.randint(1, n)
    return min(x, y), max(x, y)


lines = [f"{n} {q}", " ".join(map(str, a))]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
