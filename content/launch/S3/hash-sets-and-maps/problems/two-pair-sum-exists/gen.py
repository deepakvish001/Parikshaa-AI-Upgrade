# Args: seed n mode [v]. Prints one test.
# Modes:
#   small  - values from -v..v (default 5): equal pair sums everywhere, the answer is almost always YES
#   random - values from -v..v (default 2 * 10^9)
#   sidon  - every pair sum different (a Sidon set: 2 * p * i + (i * i mod p) for a prime p >= n,
#            scaled and shifted, shuffled): the answer is NO and every pair must be looked at
#   late   - a Sidon set with 1 planted equal pair of sums near the end: YES, found late
#   wrap   - a Sidon set near +-2 * 10^9 with 2 pairs whose true sums differ by exactly 2^32:
#            equal as 32-bit ints, so an int sum reports a false match; the true answer is NO
#   same   - mostly copies of few values: many pairs share an index with the first stored pair
#   trap   - values x, y, y (and noise with distinct sums): pairs (x, y) share index x, the true
#            answer is NO unless the noise makes it YES
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
v = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
L = 2 * 10**9


def prime_at_least(m):
    p = max(2, m)
    while any(p % d == 0 for d in range(2, int(p ** 0.5) + 1)):
        p += 1
    return p


def sidon(m, lo, hi):
    """m values in [lo, hi] with all pair sums different."""
    p = prime_at_least(m)
    base = [2 * p * i + (i * i) % p for i in range(p)]
    picked = sorted(rng.sample(base, m))
    top = picked[-1] - picked[0] or 1
    scale = max(1, (hi - lo) // top)
    shift = lo + rng.randint(0, max(0, (hi - lo) - scale * top))
    vals = [shift + scale * (x - picked[0]) for x in picked]
    rng.shuffle(vals)
    return vals


def all_sums_distinct(vals):
    seen = set()
    for j in range(len(vals)):
        for i in range(j):
            s = vals[i] + vals[j]
            if s in seen:
                return False
            seen.add(s)
    return True


if mode == "small":
    v = v or 5
    a = [rng.randint(-v, v) for _ in range(n)]
elif mode == "sidon":
    a = sidon(n, -L, L)
elif mode == "late":
    a = sidon(n, -L // 3, L // 3)
    # make the last value pair with the second-to-last the same sum as 2 early values
    i, j = 0, 1
    a[-1] = a[i] + a[j] - a[-2]
elif mode == "wrap":
    # 4 planted values: x1 + x2 = S and y1 + y2 = S - 2^32, every value inside +-2 * 10^9
    while True:
        x1 = rng.randint(L - 10**8, L)
        x2 = rng.randint(L - 10**8, L)
        s = x1 + x2 - 2**32
        y1 = rng.randint(-L, -L + 10**8)
        y2 = s - y1
        rest = sidon(max(0, n - 4), -10**9, 10**9) if n > 4 else []
        a = rest + [x1, x2, y1, y2]
        if -L <= y2 <= L and all_sums_distinct(a) and len(set(a)) == len(a):
            break
    rng.shuffle(a)
    a = a[:n]
elif mode == "same":
    v = v or 3
    pool = [rng.randint(-L, L) for _ in range(v)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "trap":
    x, y = rng.randint(-L, L), rng.randint(-L, L)
    a = [x, y, y] + (sidon(n - 3, -10**6, 10**6) if n > 3 else [])
    a = a[:n]
    rng.shuffle(a)
else:
    v = v or L
    a = [rng.randint(-v, v) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
