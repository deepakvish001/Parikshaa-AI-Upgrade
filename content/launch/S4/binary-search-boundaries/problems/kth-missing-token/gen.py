# Args: seed n q amode kmode. Prints one test: "n q", the n used account numbers a[1..n] (strictly
# increasing), then q values k, one per line.
# Size note: the stated limits are n <= 10^5, q <= 10^5 and numbers up to 10^12, but a test at all 3 limits
# at once would be far over the 900 KB input cap. So the tests with n near 10^5 use account numbers of at most
# 6 or 7 digits (amode small/dense/gaps), the tests with q near 10^5 use small n, and the tests with 13-digit
# numbers use n and q of a few 10^4.
# amode (the used numbers):
#   dense  - 1..n with a few numbers left out (almost nothing is missing inside the list)
#   gaps   - each next number is 1..g larger than the last (g given by the size), so numbers stay short
#   small  - random different numbers in 1..999999
#   sparse - random different numbers in 1..10^12
#   start  - one big first number near 10^12 - n, then the next numbers in a row: every missing number but
#            those after the list comes before a[1]
#   blocks - runs of numbers in a row with big jumps between the runs, up to about 10^12
#   top    - the last numbers are exactly 10^12 - n + 1 .. 10^12
# kmode (the asked k):
#   rand   - mixed: inside the list, just past it, and far past it
#   inside - k <= the count missing before the last used number (the answer is before a[n])
#   beyond - k larger than that count (the answer is after a[n])
#   edge   - k equal to a missing count of some a[i], or 1 more or less; also 1 and 10^12
#   big    - k in 10^11..10^12 (answers above 2^31)
#   small  - k in 1..9
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
amode = args[3] if len(args) > 3 else "small"
kmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
M = 10**12

if amode == "dense":
    out_count = rng.randint(0, max(0, min(5, n // 10)))
    pool = list(range(1, n + out_count + 1))
    for v in rng.sample(pool, out_count):
        pool.remove(v)
    a = pool
elif amode == "gaps":
    g = max(2, 600000 // max(1, n))
    a, cur = [], 0
    for _ in range(n):
        cur += rng.randint(1, g)
        a.append(cur)
elif amode == "small":
    a = sorted(rng.sample(range(1, 1000000), n))
elif amode == "sparse":
    a = sorted(rng.sample(range(1, M + 1), n))
elif amode == "start":
    s = M - n - rng.randint(0, 5)
    a = list(range(s, s + n))
elif amode == "blocks":
    r = max(1, n // 20)
    cuts = sorted(rng.sample(range(1, n), r - 1)) if r > 1 else []
    lens = [b - c for c, b in zip([0] + cuts, cuts + [n])]
    starts = sorted(rng.sample(range(1, M - n - r), r))
    a, before = [], 0
    for j in range(r):
        s0 = starts[j] + before + j
        a.extend(range(s0, s0 + lens[j]))
        before += lens[j]
elif amode == "top":
    a = sorted(set(rng.sample(range(1, M - n + 1), max(0, n // 2))) | set(range(M - (n - n // 2) + 1, M + 1)))
    a = a[-n:] if len(a) >= n else a
    while len(a) < n:
        a.insert(0, a[0] - 1)
else:
    raise SystemExit("unknown amode " + amode)
assert len(a) == n and all(a[i] < a[i + 1] for i in range(n - 1)) and 1 <= a[0] and a[-1] <= M

last_miss = a[-1] - n   # numbers missing before a[n]


def pick():
    if kmode == "small":
        return rng.randint(1, 9)
    if kmode == "big":
        return rng.randint(10**11, M)
    if kmode == "inside":
        return rng.randint(1, last_miss) if last_miss >= 1 else 1
    if kmode == "beyond":
        r = rng.random()
        if r < 0.4:
            return min(M, last_miss + rng.randint(1, 5))
        return rng.randint(min(M, last_miss + 1), M)
    if kmode == "edge":
        i = rng.randint(0, n - 1)
        m = a[i] - i - 1
        c = rng.choice([m - 1, m, m + 1, 1, M, last_miss, last_miss + 1])
        return min(M, max(1, c))
    r = rng.random()
    if r < 0.5 and last_miss >= 1:
        return rng.randint(1, last_miss)
    if r < 0.8:
        return min(M, last_miss + rng.randint(1, 1000))
    return rng.randint(1, M)


lines = [f"{n} {q}", " ".join(map(str, a))] + [str(pick()) for _ in range(q)]
sys.stdout.write("\n".join(lines) + "\n")
