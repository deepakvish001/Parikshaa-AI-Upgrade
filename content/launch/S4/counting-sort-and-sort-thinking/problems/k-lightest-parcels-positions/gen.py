# Args: seed n k wmax mode. Prints one test: "n k", then the n parcel weights on 1 line.
# Size note: the stated limits are n <= 10^5 and weights up to 10^9, but 10^5 weights of 10 digits
# would be about 1.1 MB, over the 900 KB input cap. So the tests with n = 10^5 use weights up to
# about 10^6, and the tests with weights near 10^9 stop at about 7.5 * 10^4 parcels.
# k = 0 in the args means k = n; a negative k means n + k (for example -1 is n - 1).
# mode (the weights, all in 1..wmax):
#   rand    - uniform in 1..wmax
#   dup     - drawn from a pool of about 5 values: many equal weights at the cut
#   same    - every parcel weighs the same: the answer is 1 2 ... k
#   sorted  - increasing with the position: the answer is 1 2 ... k
#   desc    - decreasing with the position: the answer is n - k + 1 ... n
#   back    - the lightest parcels sit at the back of the shelf, in decreasing weight
#   cut     - k - 1 weights of 1, then the rest are all 2 in random places: a big tie at the cut
#   ladder  - weights 1, 1, 2, 2, 3, 3, ... shuffled: a tie of 2 at every weight
#   digits  - weights with very different digit counts (catches sorting the weights as text)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, wmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
if k <= 0:
    k = n + k

if mode == "rand":
    w = [rng.randint(1, wmax) for _ in range(n)]
elif mode == "dup":
    pool = [rng.randint(1, wmax) for _ in range(5)]
    w = [rng.choice(pool) for _ in range(n)]
elif mode == "same":
    v = rng.randint(1, wmax)
    w = [v] * n
elif mode == "sorted":
    w = sorted(rng.randint(1, wmax) for _ in range(n))
elif mode == "desc":
    w = sorted((rng.randint(1, wmax) for _ in range(n)), reverse=True)
elif mode == "back":
    heavy = [rng.randint(wmax // 2 + 1, wmax) for _ in range(n - k)]
    light = sorted((rng.randint(1, wmax // 2) for _ in range(k)), reverse=True)
    w = heavy + light
elif mode == "cut":
    w = [1] * (k - 1) + [2] * (n - k + 1)
    rng.shuffle(w)
elif mode == "ladder":
    w = [min(wmax, i // 2 + 1) for i in range(n)]
    rng.shuffle(w)
elif mode == "digits":
    w = [rng.randint(1, min(wmax, 10 ** rng.randint(1, len(str(wmax))))) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, w)) + "\n")
