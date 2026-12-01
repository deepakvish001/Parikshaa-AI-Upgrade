# Args: seed n maxw mode [d]. Prints one test: "n d", then the n parcel weights w[1..n].
# Size: n up to 5 * 10^4 weights of up to 10^4 is at most 275 KB, inside the 900 KB cap.
# Modes:
#   random - w[i] uniform in 1..maxw, d uniform in 1..n (or the given d)
#   one    - d = 1: the answer is sum(w)
#   many   - d >= n (d = n, or n + something): the answer is max(w)
#   heavy  - small parcels with a few parcels of maxw: the heaviest parcel decides a lot
#   equal  - every parcel weighs maxw
#   rise   - weights grow along the line, so the late days are the heavy ones
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxw = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
given = int(args[4]) if len(args) > 4 else None
rng = random.Random(seed)

if mode == "equal":
    w = [maxw] * n
elif mode == "heavy":
    w = [rng.randint(1, max(1, maxw // 20)) for _ in range(n)]
    for _ in range(max(1, n // 50)):
        w[rng.randrange(n)] = maxw
elif mode == "rise":
    w = sorted(rng.randint(1, maxw) for _ in range(n))
else:
    w = [rng.randint(1, maxw) for _ in range(n)]

if given is not None:
    d = given
elif mode == "one":
    d = 1
elif mode == "many":
    d = n + rng.randint(0, 5)
else:
    d = rng.randint(1, n)
d = max(1, min(d, 100000))
print(n, d)
print(" ".join(map(str, w)))
