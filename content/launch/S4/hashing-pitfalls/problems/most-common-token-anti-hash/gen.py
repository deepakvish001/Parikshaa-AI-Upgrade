# Args: seed n mode [p1] [p2]. Prints one test: n, then the n tags on 1 line.
#
# Anti-hash note (measured on this machine, g++ 13.3, -O2 -std=c++17, libstdc++):
#   std::unordered_map<long long, int> hashes a long long to itself and keeps a prime number of buckets.
#   While it grows from 0 keys it walks the bucket counts 13, 29, 59, ..., 20753, 42043, 85229, 172933, ...
#   (it moves to the next prime when the size passes the bucket count). From 42044 to 85229 different keys
#   it has 85229 buckets, so keys that are all multiples of 85229 land in bucket 0, 1 long chain. Every new
#   key then walks the whole chain to check it is new: about n^2 / 2 steps in all.
#   Measured: 60000 distinct multiples of 85229 take 7.0 s, 75000 take 15.8 s, 83000 take 21.8 s with the plain
#   map; the same keys as multiples of 107897 or 172933 take 0.02 s (with fewer than 85230 keys those bucket
#   counts are never reached). The splitmix64 map takes 0.02 s on every one of them.
#   On the anti tests of this problem the plain map takes 17.0 s, 12.6 s, 9.8 s and 4.9 s (anti-1 to anti-4);
#   the splitmix64 reference at most 25 ms, Python 75 ms, Java 0.2 s, JavaScript 0.12 s.
#   Python dict, Java HashMap and JavaScript Map do not hash these keys into 1 slot (they use power-of-2 tables
#   and other hash functions), so they stay fast.
#   reserve(n) alone is no fix: it picks the first prime of that list at or above n (reserve(78000) gives
#   78779 buckets here), so a test that knows n can use multiples of that prime instead. Test anti-5 does that:
#   78000 distinct multiples of 78779 take 11 s with reserve(n) and 0.02 s with the plain map that never
#   reaches 78779 buckets.
#   This is a fact about gcc's libstdc++ here, not a promise about every judge.
#
# Size note: the stated limits are n <= 2 * 10^5 and tags up to 10^18, but 2 * 10^5 tags of 19 digits would be
# about 4 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use tags below 1000, the tests with
# 19-digit tags stop at n = 45000, and the anti tests (10-digit multiples of 85229) stop at n = 78000.
#
# modes:
#   small V      - every tag random in 1..V
#   pool d       - d different random tags in 1..10^18, each read is one of them
#   same v       - every read is tag v
#   anti d [p]   - d different multiples of p (default 85229; k * p, k <= 110000), the other n - d reads
#                  repeat a few of them; shuffled
#   tie t        - t different tags (random 10-digit), n // t reads each (n must be a multiple of t), shuffled
#   wrap         - tags x and x + m * 2^32 mixed: equal in their low 32 bits, different as 64-bit numbers
#   top          - 10^18 has the top count, smaller tags have 1 less
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
p1 = int(args[3]) if len(args) > 3 else 0
p2 = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
TOP = 10**18
PRIME = 85229

if mode == "small":
    a = [rng.randint(1, p1) for _ in range(n)]
elif mode == "pool":
    pool = [rng.randint(1, TOP) for _ in range(p1)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    a = [p1] * n
elif mode == "anti":
    prime = p2 or PRIME
    ks = rng.sample(range(1, 110001), p1)
    a = [k * prime for k in ks]
    favs = ks[: rng.randint(1, 5)]
    while len(a) < n:
        a.append(rng.choice(favs) * prime)
    rng.shuffle(a)
elif mode == "tie":
    tags = rng.sample(range(10**9, 10**10), p1)
    a = [t for t in tags for _ in range(n // p1)]
    rng.shuffle(a)
elif mode == "wrap":
    base = [rng.randint(1, 10**6) for _ in range(20)]
    a = [rng.choice(base) + rng.randint(0, 3) * 2**32 for _ in range(n)]
elif mode == "top":
    c = n // 4
    a = [TOP] * (c + 1)
    small = rng.sample(range(1, 10**6), 3)
    for t in small:
        a += [t] * c
    while len(a) < n:
        a.append(rng.randint(10**6, 10**7))
    a = a[:n]
    rng.shuffle(a)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
