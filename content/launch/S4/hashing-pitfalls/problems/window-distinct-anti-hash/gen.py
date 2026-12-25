# Args: seed n w mode [p1]. Prints one test: "n w", then the n card numbers on 1 line.
#
# Anti-hash note (measured on this machine, g++ 13.3, -O2 -std=c++17, libstdc++):
#   std::unordered_map<long long, int> hashes a long long to itself and keeps a prime number of buckets,
#   growing through 13, 29, 59, ..., 20753, 42043, 85229, 172933, ... and it never shrinks when keys are
#   erased. Once a window holds more than 42043 different cards the map has 85229 buckets for good. If every
#   card number is a multiple of 85229, all keys share bucket 0: every insert of a new card walks the whole
#   chain, and every erase walks it too (the oldest card sits at the far end of the chain, because new keys
#   go to the front of their bucket).
#   Python dict, Java HashMap and JavaScript Map do not put these keys in 1 slot, so they stay fast.
#   Measured times are in the comment of the anti mode below.
#   This is a fact about gcc's libstdc++ here, not a promise about every judge.
#
# Size note: the stated limits are n <= 2 * 10^5 and card numbers up to 10^12, but 2 * 10^5 numbers of 13 digits
# would be about 2.8 MB, far over the 900 KB input cap, and n - w + 1 large counts can pass 900 KB of output.
# So the tests with n = 2 * 10^5 use numbers below 1000 (so every count is below 1000), the tests with
# 13-digit numbers stop at n = 60000, and the anti tests (10-digit multiples of 85229) stop at n = 78000.
#
# modes:
#   rand V       - numbers random in 1..V
#   big          - numbers random in 1..10^12 (almost all different)
#   pool d       - d different random numbers in 1..10^12, each entry is one of them
#   same v       - every entry is v
#   runs         - runs of equal numbers (lengths 1..2w), from 1..20: counts drop to 0 often
#   ends         - every entry is 7 except the first and the last: only the first and the last block
#                  hold 2 different cards (catches skipping either of them)
#   anti d       - d different multiples of 85229 (c * 85229, c <= 110000) in a random order, repeated in that
#                  same cycle; with d > w every window holds w different cards, so every slide erases 1 key
#                  and inserts 1 key.
#                  Measured with the plain unordered_map on the anti tests: anti-1 18.5 s, anti-2 16.8 s,
#                  anti-3 18.1 s, anti-4 12.8 s (limit 1 s). The splitmix64 reference takes at most 20 ms,
#                  Python 55 ms, Java 0.17 s, JavaScript 85 ms on the same tests.
#   The rebuild-every-block wrong (a fresh std::set per block) runs more than 30 s on random_large-1
#   (n = 2 * 10^5, w = 10^5) and on every anti test.
import random
import sys

args = sys.stdin.readline().split()
seed, n, w, mode = int(args[0]), int(args[1]), int(args[2]), args[3]
p1 = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
TOP = 10**12
PRIME = 85229

if mode == "rand":
    a = [rng.randint(1, p1) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(1, TOP) for _ in range(n)]
elif mode == "pool":
    pool = [rng.randint(1, TOP) for _ in range(p1)]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    a = [p1] * n
elif mode == "runs":
    a = []
    while len(a) < n:
        a += [rng.randint(1, 20)] * rng.randint(1, 2 * w)
    a = a[:n]
elif mode == "ends":
    a = [7] * n
    a[0], a[-1] = 1, 2
elif mode == "anti":
    cyc = [c * PRIME for c in rng.sample(range(1, 110001), p1)]
    a = [cyc[i % p1] for i in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {w}\n" + " ".join(map(str, a)) + "\n")
