# Args: seed q xmode kmode. Prints one test: "q", then q lines "x k".
# A line with x and k both near 10^18 is 40 bytes, so q = 2 * 10^4 such lines is about 800 KB: the stated
# limits fit in one test.
# xmode (the first number x):
#   big    - random in 0..10^18
#   small  - random in 0..10^9 + 100 (x can be just over M)
#   digit  - random in 0..9
#   mult   - a multiple of M = 1000000007 (0, M, 2M, ...): the side is 0 mod M
#   one    - x = 1 + j * M: the side is 1 mod M
#   minus  - x = M - 1 + j * M: the side is M - 1 mod M, so 1 after any round
#   mix    - a mix of all of the above, mostly big
# kmode (the number of rounds k):
#   big    - random in 0..10^18
#   max    - k = 10^18
#   mid    - random in 0..1000
#   small  - random in 0..20
#   zero   - k = 0
#   bits   - k = 2^t or 2^t - 1 for a random t up to 59, or near 10^18
#   period - k = j * (M - 1) + d or j * M + d with d in 0..40 (catches k reduced mod M - 1 or mod M)
#   brute  - random in 0..60 (the brute force squares k times)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
xmode = args[2] if len(args) > 2 else "big"
kmode = args[3] if len(args) > 3 else "big"
rng = random.Random(seed)
M = 1000000007
TOP = 10**18


def make_x(mode):
    if mode == "mix":
        mode = rng.choice(["big"] * 5 + ["small", "digit", "mult", "one", "minus"])
    if mode == "big":
        return rng.randint(0, TOP)
    if mode == "small":
        return rng.randint(0, M + 100)
    if mode == "digit":
        return rng.randint(0, 9)
    if mode == "mult":
        return M * rng.randint(0, TOP // M)
    if mode == "one":
        return 1 + M * rng.randint(0, (TOP - 1) // M)
    if mode == "minus":
        return M - 1 + M * rng.randint(0, (TOP - M + 1) // M)
    raise SystemExit("unknown xmode " + mode)


def make_k(mode):
    if mode == "big":
        return rng.randint(0, TOP)
    if mode == "max":
        return TOP
    if mode == "mid":
        return rng.randint(0, 1000)
    if mode == "small":
        return rng.randint(0, 20)
    if mode == "zero":
        return 0
    if mode == "bits":
        c = rng.randint(0, 2)
        if c == 0:
            return 2 ** rng.randint(0, 59)
        if c == 1:
            return 2 ** rng.randint(1, 59) - 1
        return TOP - rng.randint(0, 1000)
    if mode == "period":
        base = rng.choice([M - 1, M])
        return base * rng.randint(1, TOP // base - 1) + rng.randint(0, 40)
    if mode == "brute":
        return rng.randint(0, 60)
    raise SystemExit("unknown kmode " + mode)


lines = [str(q)]
for _ in range(q):
    lines.append(f"{make_x(xmode)} {make_k(kmode)}")
sys.stdout.write("\n".join(lines) + "\n")
