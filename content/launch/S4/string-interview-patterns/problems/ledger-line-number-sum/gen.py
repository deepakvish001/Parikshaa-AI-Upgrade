# Args: seed L maxd mode. Prints one test: 1 line of about L characters (never more than L),
# words and integer tokens mixed, separated by spaces.
# maxd is the most digits an integer token gets (1..12).
# Modes:
#   mix     - about 1 token in 3 is an integer, the rest are ledger words
#   trick   - many tokens that look like numbers but are not: 7kg, +-4, --5, 1_000, 3.5, 1,000, 50/-, "-", "+"
#   allnum  - every token is an integer (signs and leading zeros included)
#   nonum   - no token is an integer (the answer is 0 0)
#   big     - every integer has exactly maxd digits, mostly positive: the sum passes 2^31 by far
#   spaces  - like mix, but with runs of spaces between tokens and at both ends of the line
#   under   - like mix, plus many digit groups joined by "_" (Python's int() accepts them)
import random
import sys

args = sys.stdin.readline().split()
seed, L, maxd = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "mix"
rng = random.Random(seed)

WORDS = ["Paid", "to", "Ramu", "got", "back", "for", "tea", "chai", "rent", "Rs.", "bags", "cash", "UPI",
         "udhaar", "Sharma", "ji", "milk", "rice", "sugar", "bill", "advance", "Sold", "and", "minus",
         "plus", "total", "note:", "(gift)", "x", "kg"]
TRICK = ["7kg", "+-4", "--5", "1_000", "3.5", "1,000", "50/-", "-", "+", "4-", "12a", "a12", "Rs.50",
         "#12", "(20)", "1e5", "0x1F", "2_5", "++3", "-+8", "5+", "-.5", "+5.", "9_9_9", "1-2", "10%"]


def number():
    d = rng.randint(1, maxd)
    digits = str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(d - 1))
    if d > 1 and rng.random() < 0.08:
        digits = "0" + digits[1:]
    if rng.random() < 0.05:
        digits = "0" * d
    return rng.choice(["", "", "+", "-", "-"]) + digits


def big_number():
    digits = str(rng.randint(1, 9)) + "".join(str(rng.randint(0, 9)) for _ in range(maxd - 1))
    return ("-" if rng.random() < 0.1 else "") + digits


def word():
    if rng.random() < 0.85:
        return rng.choice(WORDS)
    return "".join(rng.choice("abcdefghijklmnopqrstuvwxyzABCDEFGHIJ.,:;!?/()&*") for _ in range(rng.randint(1, 8)))


def under():
    parts = [str(rng.randint(1, 99)) for _ in range(rng.randint(2, 3))]
    return rng.choice(["", "-", "+"]) + "_".join(parts)


def token():
    r = rng.random()
    if mode == "allnum":
        return number()
    if mode == "nonum":
        return rng.choice(TRICK) if r < 0.4 else word()
    if mode == "big":
        return big_number() if r < 0.8 else word()
    if mode == "trick":
        if r < 0.5:
            return rng.choice(TRICK)
        return number() if r < 0.75 else word()
    if mode == "under":
        if r < 0.25:
            return under()
        return number() if r < 0.55 else word()
    return number() if r < 0.35 else word()


parts = []
length = 0
if mode == "spaces":
    lead = " " * rng.randint(1, 3)
    parts.append(lead)
    length = len(lead)
while True:
    t = token()
    sep = (" " * rng.randint(1, 4)) if mode == "spaces" else " "
    add = len(t) + (len(sep) if length > 0 else 0)
    if length + add + (3 if mode == "spaces" else 0) > L:
        break
    if length > 0:
        parts.append(sep)
    parts.append(t)
    length += add
if mode == "spaces":
    parts.append(" " * rng.randint(1, 3))
line = "".join(parts)
if not line.strip():
    line = "0"
print(line)
