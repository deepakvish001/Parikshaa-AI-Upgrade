# Args: seed q qmode. Prints one test: q, then q lines "l r" with 0 <= l <= r <= 10^18.
# The full limits fit: 2 * 10^4 lines of at most 39 characters are under 800 KB.
# qmode (the queries):
#   small    - l <= r in 0..1000
#   shortbig - l anywhere up to 10^18, r = l + 0..1000 (big numbers, short ranges)
#   equal    - l = r, anywhere up to 10^18
#   topeq    - l = r in the last 10^6 values below 10^18 (the largest answers)
#   pow      - ranges that touch a power of two 2^k with k <= 16: [2^k, 2^(k+1) - 1], [2^k - a, 2^k + b], ...
#   powbig   - the same with k up to 59 (long ranges)
#   prefix   - l and r share a random high prefix and differ below a random bit k (1..59)
#   long     - a nonzero high prefix and a range of length about 2^30..2^50 below it: the AND stays nonzero,
#              so a loop from l to r runs for ages even when it stops at 0
#   nearpow  - l is a multiple of 2^k and r = l + 2^k - 1 with k in 49..58, so l ^ r is all ones (a floating
#              point log2 rounds it up to the next power of two)
#   rand     - l <= r uniform in 0..10^18
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
qmode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)
M = 10**18


def pow_query(kmax):
    k = rng.randint(1, kmax)
    p = 1 << k
    kind = rng.randint(0, 3)
    if kind == 0:
        l, r = p, 2 * p - 1
    elif kind == 1:
        l, r = p - rng.randint(1, min(p, 50)), p + rng.randint(0, 50)
    elif kind == 2:
        l, r = p, p + rng.randint(0, p - 1)
    else:
        l, r = p - 1, p
    return max(0, l), min(M, r)


def query():
    if qmode == "small":
        a, b = rng.randint(0, 1000), rng.randint(0, 1000)
        return min(a, b), max(a, b)
    if qmode == "shortbig":
        l = rng.randint(0, M)
        return l, min(M, l + rng.randint(0, 1000))
    if qmode == "equal":
        x = rng.randint(0, M)
        return x, x
    if qmode == "topeq":
        x = rng.randint(M - 10**6, M)
        return x, x
    if qmode == "pow":
        return pow_query(16)
    if qmode == "powbig":
        return pow_query(59)
    if qmode == "prefix":
        x = rng.randint(1, M)
        k = rng.randint(1, 59)
        base = (x >> k) << k
        a, b = base + rng.randint(0, (1 << k) - 1), base + rng.randint(0, (1 << k) - 1)
        a, b = min(a, M), min(b, M)
        return min(a, b), max(a, b)
    if qmode == "long":
        k = rng.randint(30, 50)
        base = (rng.randint(1, M >> k) << k)
        l = base + rng.randint(0, 1 << 20)
        r = base + (1 << k) - 1 - rng.randint(0, 1 << 20)
        return l, min(M, r)
    if qmode == "nearpow":
        k = rng.randint(49, 58)
        l = rng.randint(1, (M >> k) - 1) << k
        return l, l + (1 << k) - 1
    if qmode == "rand":
        a, b = rng.randint(0, M), rng.randint(0, M)
        return min(a, b), max(a, b)
    raise SystemExit("unknown qmode " + qmode)


lines = [str(q)]
for _ in range(q):
    l, r = query()
    lines.append(f"{l} {r}")
sys.stdout.write("\n".join(lines) + "\n")
