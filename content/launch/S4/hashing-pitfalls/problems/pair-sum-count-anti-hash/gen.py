# Args: seed n mode [p1] [p2]. Prints one test: "n k", then the n card codes on 1 line.
#
# Anti-hash note (measured on this machine, g++ 13.3, -O2 -std=c++17, libstdc++):
#   std::unordered_map<long long, int> hashes a long long to itself and keeps a prime number of buckets,
#   growing through 13, 29, 59, ..., 20753, 42043, 85229, 172933, ... From 42044 to 85229 different keys it
#   has 85229 buckets. If every code is a multiple of 85229 and k is one too, then every code AND every
#   looked-up partner k - a[i] is 0 mod 85229: all of them go to bucket 0, 1 chain. Each lookup of a missing
#   partner walks the whole chain, and so does each insert of a new code.
#   Python dict, Java HashMap and JavaScript Map do not put these keys in 1 slot, so they stay fast.
#   Measured times of the plain map on the anti tests are in the comment of the anti mode below.
#   This is a fact about gcc's libstdc++ here, not a promise about every judge.
#
# Size note: the stated limits are n <= 2 * 10^5 and codes up to 10^12, but 2 * 10^5 codes of 13 digits would
# be about 2.8 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use codes below 1000, the tests
# with 13-digit codes stop at n = 60000, and the anti tests (10-digit multiples of 85229) stop at n = 78000.
#
# modes:
#   rand V       - codes random in 0..V; k = the sum of 2 random cards (so there is at least 1 pair)
#   same v       - every code is v and k = 2v: every pair counts, n(n - 1) / 2 in all
#   pool d       - d different random codes in 0..10^12, each card is one of them; k = sum of 2 random cards
#   half         - k even, about a third of the cards are k / 2, the rest random in 0..k
#   none         - every code even and k odd: no pair at all
#   anti d K     - d different multiples of 85229 (c * 85229, 1 <= c <= 110000), the other n - d cards repeat
#                  a few of them; k = K * 85229. With K = 110001 most partners exist (many pairs); with
#                  K = 300000 no partner exists, so every lookup walks the chain and misses (answer 0).
#                  Measured with the plain unordered_map on the anti tests: anti-1 28.4 s, anti-2 more than
#                  30 s, anti-3 9.5 s, anti-4 24.4 s (limit 1 s). The splitmix64 reference takes at most 25 ms,
#                  Python 55 ms, Java 0.15 s, JavaScript 80 ms on the same tests.
#   The O(n^2) all-pairs wrong takes 13.3 s on random_large-1 (2 * 10^5 cards).
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
p1 = int(args[3]) if len(args) > 3 else 0
p2 = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
TOP = 10**12
PRIME = 85229


def some_pair_sum(a):
    if len(a) == 1:
        return min(2 * TOP, a[0] + rng.randint(0, 9))
    i, j = rng.sample(range(len(a)), 2)
    return a[i] + a[j]


if mode == "rand":
    a = [rng.randint(0, p1) for _ in range(n)]
    k = some_pair_sum(a)
elif mode == "same":
    a = [p1] * n
    k = 2 * p1
elif mode == "pool":
    pool = [rng.randint(0, TOP) for _ in range(p1)]
    a = [rng.choice(pool) for _ in range(n)]
    k = some_pair_sum(a)
elif mode == "half":
    k = 2 * rng.randint(1, 500)
    a = [k // 2 if rng.random() < 0.34 else rng.randint(0, k) for _ in range(n)]
elif mode == "none":
    k = 2 * rng.randint(0, 10**6) + 1
    a = [2 * rng.randint(0, 10**6) for _ in range(n)]
elif mode == "anti":
    cs = rng.sample(range(1, 110001), p1)
    favs = cs[: rng.randint(1, 5)]
    while len(cs) < n:
        cs.append(rng.choice(favs))
    rng.shuffle(cs)
    a = [c * PRIME for c in cs]
    k = p2 * PRIME
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, a)) + "\n")
