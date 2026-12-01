# Args: seed t mode. Prints one test: t, then t tokens, 1 per line.
# Modes:
#   mix    - every kind of token below, mixed
#   valid  - only valid plain 32-bit integers, of every length from 1 to 10 digits
#   near   - values within 60 of the 4 edges -2147483649, -2147483648, 2147483647, 2147483648,
#            with and without a "+" sign
#   zeros  - 0, -0, +0, 00, 007, -007, +0010 and other zero tricks, plus some valid numbers
#   wrap   - 20 to 30 digit numbers equal to m * 2^64 + v with a small v: a 64-bit value built
#            without a length check wraps around to v
#   junk   - signs alone, 2 signs, letters, dots, commas, underscores, spaces are never used
# Every token has 1 to 30 characters from ASCII 33..126.
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mix"
rng = random.Random(seed)
LO, HI = -2**31, 2**31 - 1


def plain(v):
    return str(v)


def valid():
    d = rng.randint(1, 10)
    if d == 10:
        v = rng.randint(1000000000, HI) if rng.random() < 0.5 else -rng.randint(1000000000, -LO)
    else:
        v = rng.randint(10 ** (d - 1) if d > 1 else 0, 10 ** d - 1)
        if v and rng.random() < 0.4:
            v = -v
    s = plain(v)
    if v > 0 and rng.random() < 0.15:
        s = "+" + s
    return s


def near():
    edge = rng.choice([LO - 1, LO, HI, HI + 1])
    v = edge + rng.randint(-60, 60)
    s = plain(v)
    if v > 0 and rng.random() < 0.3:
        s = "+" + s
    return s


ZEROS = ["0", "-0", "+0", "00", "007", "-007", "+0010", "000", "-00", "0000000000", "01", "+01", "-0123"]


def zeros():
    if rng.random() < 0.6:
        return rng.choice(ZEROS)
    return valid()


def wrap():
    v = rng.randint(-1000, 1000)
    m = rng.randint(1, 10 ** rng.randint(0, 10))
    x = m * 2**64 + v
    s = plain(x)
    return s[:30]


JUNK = ["-", "+", "+-5", "--5", "++7", "12a", "a12", "3.5", "1,000", "1_000", "0x1F", "1e5", "5-", "-+0",
        "Rs.50", "#12", "(7)", "12/3", "-12-", "+", "--", "abc", "NaN", "inf"]


def junk():
    if rng.random() < 0.7:
        return rng.choice(JUNK)
    s = valid()
    k = rng.randint(0, len(s))
    return s[:k] + rng.choice("abxyz.,_/#-+") + s[k:]


def long_num():
    d = rng.randint(11, 29)
    s = str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(d - 1))
    return rng.choice(["", "-", "+"]) + s


GEN = {"valid": valid, "near": near, "zeros": zeros, "wrap": wrap, "junk": junk}
toks = []
for _ in range(t):
    if mode in GEN:
        toks.append(GEN[mode]())
    else:
        toks.append(rng.choice([valid, valid, near, zeros, wrap, junk, long_num])())
print(t)
print("\n".join(toks))
