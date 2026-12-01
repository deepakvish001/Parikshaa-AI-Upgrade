# Args: seed q maxn mode. Prints one test: "q", then q lines with 1 trip length n each.
# Size note: an answer line is at most 18 bytes ("114 492113 492227"), so q = 5 * 10^4 answers stay
# under 900 KB even when every n is 10^6.
# Modes:
#   random  - every n uniform in 1..maxn
#   max     - every n is maxn
#   primes  - every n is a random prime <= maxn (the trip ends right on a dhaba)
#   records - n is r or r - 1 for a prime r that closes a new record gap, so "primes < n" and
#             "primes <= n" give different answers
#   tiny    - every n in 1..6 (fewer than 2 primes, and the very first pairs)
#   ties    - n just before the next record, where several pairs tie with the record gap
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxn = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def sieve(N):
    is_p = bytearray([1]) * (N + 1)
    is_p[0] = is_p[1] = 0
    p = 2
    while p * p <= N:
        if is_p[p]:
            is_p[p * p::p] = bytes(len(range(p * p, N + 1, p)))
        p += 1
    return [x for x in range(2, N + 1) if is_p[x]]


qs = []
if mode == "max":
    qs = [maxn] * q
elif mode == "tiny":
    qs = [rng.randint(1, min(6, maxn)) for _ in range(q)]
elif mode in ("primes", "records", "ties"):
    pr = sieve(max(maxn, 3))
    rec_end = []
    best = 0
    for i in range(1, len(pr)):
        if pr[i] - pr[i - 1] > best:
            best = pr[i] - pr[i - 1]
            rec_end.append(pr[i])
    for _ in range(q):
        if mode == "primes":
            qs.append(rng.choice(pr))
        elif mode == "records":
            r = rng.choice(rec_end)
            qs.append(r - rng.randint(0, 1))
        else:
            k = rng.randrange(len(rec_end))
            top = rec_end[k + 1] - 1 if k + 1 < len(rec_end) else maxn
            qs.append(rng.randint(rec_end[k], top))
else:
    qs = [rng.randint(1, maxn) for _ in range(q)]
qs = [min(max(1, n), maxn) for n in qs]
print(q)
print("\n".join(map(str, qs)))
