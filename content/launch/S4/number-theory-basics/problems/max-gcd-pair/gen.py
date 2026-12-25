# Args: seed n maxv mode. Prints one test: "n", then the n ribbon lengths a[1..n].
# Size note: 10^5 lengths of at most 7 digits and a space are at most 800 KB.
# Modes:
#   random  - every length uniform in 1..maxv
#   coprime - distinct primes up to maxv, filled up with 1s, shuffled: the answer is 1, so the
#             count-multiples loop must walk every d from max down to 1
#   planted - random lengths in 1..maxv // 50, then g and 2g for a large g at 2 random late places
#   dup     - lengths from a small set, so equal lengths decide the answer
#   ties    - random small lengths, plus 4 multiples of 1 large g at random places
#   maxdup  - random lengths below maxv, and maxv itself at 2 random places
#   apart   - distinct primes above 10^4 and 1s, plus g and k * g (g < 1000, k >= 3): the best pair
#             is neither among the longest ribbons nor adjacent after sorting
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)


def primes_upto(N):
    s = bytearray([1]) * (N + 1)
    s[0] = 0
    if N >= 1:
        s[1] = 0
    p = 2
    while p * p <= N:
        if s[p]:
            s[p * p::p] = bytes(len(range(p * p, N + 1, p)))
        p += 1
    return [x for x in range(N + 1) if s[x]]


if mode == "coprime":
    pr = primes_upto(maxv)
    rng.shuffle(pr)
    a = pr[:n] + [1] * max(0, n - len(pr))
    rng.shuffle(a)
elif mode == "apart":
    pr = [x for x in primes_upto(maxv) if x > 10000]
    rng.shuffle(pr)
    a = pr[:n - 2] + [1] * max(0, n - 2 - len(pr))
    g = rng.randint(300, 900)
    a += [g, g * rng.choice([7, 11, 13])]
    rng.shuffle(a)
elif mode == "planted":
    low = max(1, maxv // 50)
    a = [rng.randint(1, low) for _ in range(n)]
    g = rng.randint(max(1, maxv // 3), max(1, maxv // 2))
    i, j = rng.sample(range(n // 2, n), 2) if n >= 4 else (0, 1)
    a[i], a[j] = g, 2 * g
elif mode == "dup":
    pool = [rng.randint(1, maxv) for _ in range(max(2, n // 4))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "ties":
    low = max(1, maxv // 50)
    a = [rng.randint(1, low) for _ in range(n)]
    g = rng.randint(max(1, maxv // 6), max(1, maxv // 4))
    for k, pos in enumerate(rng.sample(range(n), min(4, n))):
        a[pos] = g * (k % 3 + 1)
elif mode == "maxdup":
    a = [rng.randint(1, max(1, maxv - 1)) for _ in range(n)]
    i, j = rng.sample(range(n), 2)
    a[i] = a[j] = maxv
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
