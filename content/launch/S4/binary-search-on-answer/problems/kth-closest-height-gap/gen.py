# Args: seed n kmode hmode H. Prints one test: "n k", then the n pole heights in 0..H.
# The stated limits fit: 10^5 heights of up to 7 digits are about 800 KB.
# kmode (P = n(n-1)/2 is the number of pairs):
#   rand  - k uniform in 1..P
#   first - k = 1 (the smallest gap)
#   last  - k = P (the largest gap: max - min)
#   half  - k = P // 2
#   small - k uniform in 1..min(P, 50)
#   big   - k uniform in 2^31..P (needs P > 2^31): breaks a 32-bit k
#   zeroend  - k = the number of pairs with gap 0: the answer is 0 (use a hmode with repeats)
#   zeronext - k = that number + 1: the first pair with a gap above 0
# hmode:
#   rand     - uniform in 0..H, repeats allowed
#   distinct - distinct, uniform in 0..H (needs H + 1 >= n)
#   dup      - only 4 different heights: many gaps are 0
#   sorted   - rand, printed increasing
#   rev      - rand, printed decreasing
#   cluster  - 3 tight groups far apart
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
kmode = args[2] if len(args) > 2 else "rand"
hmode = args[3] if len(args) > 3 else "rand"
H = int(args[4]) if len(args) > 4 else 10**6
rng = random.Random(seed)
P = n * (n - 1) // 2
if kmode == "rand":
    k = rng.randint(1, P)
elif kmode == "first":
    k = 1
elif kmode == "last":
    k = P
elif kmode == "half":
    k = max(1, P // 2)
elif kmode == "small":
    k = rng.randint(1, min(P, 50))
elif kmode == "big":
    k = rng.randint(2**31, P)
else:
    if kmode not in ("zeroend", "zeronext"):
        raise SystemExit("unknown kmode " + kmode)
    k = 1

if hmode in ("rand", "sorted", "rev"):
    h = [rng.randint(0, H) for _ in range(n)]
elif hmode == "distinct":
    h = rng.sample(range(H + 1), n)
elif hmode == "dup":
    vals = [rng.randint(0, H) for _ in range(4)]
    h = [rng.choice(vals) for _ in range(n)]
elif hmode == "cluster":
    centres = [rng.randint(0, H) for _ in range(3)]
    h = [min(H, max(0, rng.choice(centres) + rng.randint(-20, 20))) for _ in range(n)]
else:
    raise SystemExit("unknown hmode " + hmode)
if hmode == "sorted":
    h.sort()
elif hmode == "rev":
    h.sort(reverse=True)
if kmode in ("zeroend", "zeronext"):
    from collections import Counter
    z = sum(c * (c - 1) // 2 for c in Counter(h).values())
    k = max(1, min(P, z + (kmode == "zeronext")))
sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, h)) + "\n")
