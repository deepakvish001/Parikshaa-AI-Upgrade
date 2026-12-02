# Args: seed t n vmode kmode. Prints one test: t campers, each with n days (t * n <= 2 * 10^5).
# Size note: the stated limits are a total of 2 * 10^5 days and codes below 2^30, but 2 * 10^5 codes of
# 10 digits each would be about 2.2 MB, far over the 900 KB input cap. So the tests with 2 * 10^5 days in
# all use codes below 1024 (at most 4 bytes each, about 800 KB), and the tests with codes up to 2^30 - 1
# stop at 75000 days in all.
# vmode (the day codes):
#   full     - random in 0..2^30 - 1
#   small    - random in 0..1023
#   small9   - random in 0..511 (bit 9 never appears)
#   tiny     - random in 0..15
#   single   - exactly 1 random bit out of bits 0..29
#   single10 - exactly 1 random bit out of bits 0..9
#   sparse   - 0 with chance 1/2, else 1 random bit out of 0..9
#   ends     - every code 0 except the first (1) and the last (512): only the whole diary reaches 513
#   shared   - pairs of equal codes next to a third code, so a bit is often held by 2 days at once
# kmode (the target k):
#   zero     - k = 0 (every 1-day stretch works: the answer is 1)
#   rand     - k random below 2^w, where w is the number of bits the codes use
#   total    - k = the OR of all the days (some stretch always works, often a long one)
#   over     - k = the OR of all the days + 1 (no stretch works: the answer is -1), capped below 2^30
#   piece    - k = the OR of a random stretch of up to 12 days (an answer of at most 12)
#   topplus1 - k = (the highest bit of the whole OR) + 1: many ORs pass k without having bit 0
#   ends     - k = 513 (with vmode ends: the answer is n)
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "small"
kmode = args[4] if len(args) > 4 else "rand"
rng = random.Random(seed)
F = (1 << 30) - 1
WIDTH = {"full": 30, "small": 10, "small9": 10, "tiny": 4, "single": 30, "single10": 10, "sparse": 10,
         "ends": 10, "shared": 10}


def codes():
    if vmode == "full":
        return [rng.randint(0, F) for _ in range(n)]
    if vmode == "small":
        return [rng.randint(0, 1023) for _ in range(n)]
    if vmode == "small9":
        return [rng.randint(0, 511) for _ in range(n)]
    if vmode == "tiny":
        return [rng.randint(0, 15) for _ in range(n)]
    if vmode == "single":
        return [1 << rng.randrange(30) for _ in range(n)]
    if vmode == "single10":
        return [1 << rng.randrange(10) for _ in range(n)]
    if vmode == "sparse":
        return [0 if rng.random() < 0.5 else 1 << rng.randrange(10) for _ in range(n)]
    if vmode == "ends":
        a = [0] * n
        a[0] |= 1
        a[-1] |= 512
        return a
    if vmode == "shared":
        a = []
        while len(a) < n:
            x, y = 1 << rng.randrange(10), 1 << rng.randrange(10)
            a += [x, x, y]
        return a[:n]
    raise SystemExit("unknown vmode " + vmode)


def target(a):
    whole = 0
    for x in a:
        whole |= x
    if kmode == "zero":
        return 0
    if kmode == "rand":
        return rng.randint(0, (1 << WIDTH[vmode]) - 1)
    if kmode == "total":
        return whole
    if kmode == "over":
        return min(whole + 1, F)
    if kmode == "piece":
        l = rng.randrange(n)
        r = min(n, l + rng.randint(1, 12))
        acc = 0
        for x in a[l:r]:
            acc |= x
        return acc
    if kmode == "topplus1":
        return (1 << (whole.bit_length() - 1)) + 1 if whole > 1 else whole
    if kmode == "ends":
        return 513
    raise SystemExit("unknown kmode " + kmode)


lines = [str(t)]
for _ in range(t):
    a = codes()
    lines.append(f"{n} {target(a)}")
    lines.append(" ".join(map(str, a)))
sys.stdout.write("\n".join(lines) + "\n")
