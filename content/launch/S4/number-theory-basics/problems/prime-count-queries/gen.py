# Args: seed q maxn mode. Prints one test: q, then q values n on 1 line.
# Size: q = 10^5 values of up to 7 digits is at most 800 KB of input, and the answers (at most
# 78498, 5 digits) are at most 600 KB, so the stated limits fit in one test.
# Modes:
#   random - every n uniform in 1..maxn
#   max    - every n is maxn
#   primes - every n is a prime <= maxn (n itself must be counted)
#   pm1    - pairs "p, p - 1" for primes p <= maxn (the answers differ by exactly 1)
#   high   - every n in maxn - 999..maxn (a big sieve, every answer large)
#   tiny   - every n in 1..3 (the answers 0, 1, 2)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def primes_upto(m):
    s = bytearray([1]) * (m + 1)
    s[0] = 0
    if m >= 1:
        s[1] = 0
    p = 2
    while p * p <= m:
        if s[p]:
            s[p * p::p] = bytes(len(range(p * p, m + 1, p)))
        p += 1
    return [i for i in range(m + 1) if s[i]]


if mode == "max":
    ns = [maxn] * q
elif mode in ("primes", "pm1"):
    ps = primes_upto(maxn)
    if mode == "primes":
        ns = [rng.choice(ps) for _ in range(q)]
    else:
        ns = []
        while len(ns) < q:
            p = rng.choice(ps)
            ns.append(p)
            if len(ns) < q:
                ns.append(max(1, p - 1))
elif mode == "high":
    ns = [rng.randint(max(1, maxn - 999), maxn) for _ in range(q)]
elif mode == "tiny":
    ns = [rng.randint(1, 3) for _ in range(q)]
else:
    ns = [rng.randint(1, maxn) for _ in range(q)]
print(q)
print(" ".join(map(str, ns)))
