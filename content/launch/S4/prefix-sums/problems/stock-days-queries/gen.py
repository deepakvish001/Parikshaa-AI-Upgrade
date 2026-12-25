# Args: seed n q vmode qmode. Prints one test: "n q", the n daily changes c[1..n], then q lines "l r".
# Size note: the stated limits are n <= 2 * 10^5, q <= 5 * 10^4 and |c[i]| <= 10^4, but a test at all
# 3 limits at once would be far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit
# changes (vmode digit/pos), the tests with q = 5 * 10^4 use a smaller n, and the tests with |c[i]| = 10^4
# on every day stop at about 1.2 * 10^5 days.
# vmode (the daily changes):
#   digit   - random in -9..9
#   pos     - random in 0..9 (the stock only grows)
#   big     - random in -10^4..10^4
#   max     - every day +10^4 (the largest stock-days)
#   min     - every day -10^4 (the most negative stock-days)
#   backlog - random in -9..3: the stock sinks below 0 and stays there
#   zero    - every change is 0
#   wave    - +v, -v, +v, -v, ...: the stock jumps between v and 0
#   front   - large deliveries on the first few days, then small changes: the stock carried in
#             from before day l is large (catches restarting the stock at day l)
# qmode (the queries):
#   rand    - l <= r uniform
#   full    - every query is 1 n
#   late    - r in the last tenth of the days, l anywhere up to r (the most work for a slow walk)
#   single  - l = r
#   edgel   - l is 1, 2 or r itself (catches p2[l] instead of p2[l - 1])
#   short   - r - l < 5
#   first   - l = 1
#   tail    - l and r both in the second half
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "digit"
qmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
V = 10**4

if vmode == "digit":
    c = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "pos":
    c = [rng.randint(0, 9) for _ in range(n)]
elif vmode == "big":
    c = [rng.randint(-V, V) for _ in range(n)]
elif vmode == "max":
    c = [V] * n
elif vmode == "min":
    c = [-V] * n
elif vmode == "backlog":
    c = [rng.randint(-9, 3) for _ in range(n)]
elif vmode == "zero":
    c = [0] * n
elif vmode == "wave":
    v = rng.randint(1, V)
    c = [v if i % 2 == 0 else -v for i in range(n)]
elif vmode == "front":
    k = max(1, min(n, rng.randint(1, 5)))
    c = [V] * k + [rng.randint(-9, 9) for _ in range(n - k)]
else:
    raise SystemExit("unknown vmode " + vmode)


def query():
    if qmode == "full":
        return 1, n
    if qmode == "late":
        r = rng.randint(max(1, n - n // 10), n)
        return rng.randint(1, r), r
    if qmode == "edgel":
        r = rng.randint(2, n) if n > 1 else 1
        return min(r, rng.choice([1, 2, r])), r
    if qmode == "single":
        x = rng.randint(1, n)
        return x, x
    if qmode == "short":
        l = rng.randint(1, n)
        return l, min(n, l + rng.randint(0, 4))
    if qmode == "first":
        return 1, rng.randint(1, n)
    if qmode == "tail":
        a, b = rng.randint((n + 1) // 2, n), rng.randint((n + 1) // 2, n)
        return min(a, b), max(a, b)
    a, b = rng.randint(1, n), rng.randint(1, n)
    return min(a, b), max(a, b)


lines = [f"{n} {q}", " ".join(map(str, c))]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
