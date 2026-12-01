# Args: seed n mode [big]. Prints one test: "n", then n slip lines.
# Every line has at least 1 character, uses only spaces and printable ASCII (codes 32..126),
# and never ends with a space. The whole input stays at most 8 * 10^5 characters.
# mode (what the lines look like):
#   mix     - every kind of line below, at random
#   small   - spaces, an optional sign, a short number (0..99999) and maybe junk after it
#   over    - numbers of 10 to 40 digits, both signs (they clamp, and wrap a 64-bit value)
#   edge    - values next to the limits: 2147483646..2147483649 and their negatives, with leading zeros
#   nodigit - lines with no digits where they count: letters first, a lone sign, "+-5", "- 5"
#   huge    - 1 or 2 lines of `big` digits each (the exact big number is slow to build)
#   spaces  - lines with `big` leading spaces before a number
#   zeros   - a sign, `big` leading zeros, then a number that fits
#   tiny    - lines of 1 character: a digit, a sign or a letter (for the most lines)
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
big = int(args[3]) if len(args) > 3 else 0
rng = random.Random(seed)
LET = "abcdefghijklmnopqrstuvwxyzkWhKWH"
JUNK = LET + ".,:;/#-+*()=_ " + LET


def tail():
    if rng.random() < 0.5:
        return ""
    t = "".join(rng.choice(JUNK) for _ in range(rng.randint(1, 6)))
    t = t.rstrip(" ")
    return t if t else "x"


def sp(k=3):
    return " " * rng.randint(0, k)


def sign():
    return rng.choice(["", "", "+", "-", "-"])


def digits(k):
    return "".join(rng.choice("0123456789") for _ in range(k))


def line_small():
    return sp() + sign() + str(rng.randint(0, 99999)) + tail()


def line_over():
    return sp() + sign() + str(rng.randint(1, 9)) + digits(rng.randint(9, 39)) + tail()


def line_edge():
    v = rng.choice([2147483646, 2147483647, 2147483648, 2147483649, 2147483650, 4294967296, 4294967295])
    s = rng.choice(["", "+", "-", "-"])
    return sp() + s + "0" * rng.randint(0, 12) + str(v) + tail()


def line_nodigit():
    c = rng.randint(0, 5)
    if c == 0:
        return sp() + rng.choice(LET) + str(rng.randint(0, 999))
    if c == 1:
        return sp() + rng.choice(["+", "-"])
    if c == 2:
        return sp() + rng.choice(["+-", "-+", "++", "--"]) + str(rng.randint(0, 999))
    if c == 3:
        return sp() + rng.choice(["+", "-"]) + " " + str(rng.randint(0, 999))
    if c == 4:
        return sp() + "." + str(rng.randint(0, 999))
    return sp() + rng.choice(LET) + tail()


KINDS = {"small": line_small, "over": line_over, "edge": line_edge, "nodigit": line_nodigit}

if mode == "huge":
    lines = [rng.choice(["", "-"]) + str(rng.randint(1, 9)) + digits(big - 1) for _ in range(n)]
elif mode == "spaces":
    lines = [" " * big + sign() + str(rng.randint(0, 10**9)) for _ in range(n)]
elif mode == "zeros":
    lines = [sign() + "0" * big + str(rng.randint(0, 2**31 - 1)) for _ in range(n)]
elif mode == "tiny":
    lines = [rng.choice("0123456789+-ak") for _ in range(n)]
elif mode == "mix":
    fs = list(KINDS.values())
    lines = [rng.choice(fs)() for _ in range(n)]
else:
    lines = [KINDS[mode]() for _ in range(n)]
sys.stdout.write(str(n) + "\n" + "\n".join(lines) + "\n")
