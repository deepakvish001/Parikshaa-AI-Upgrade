# Args: seed k lo hi mode. Prints one test: the encoding of k words, 1 line, each word written as
# <length>#<word>. Word lengths are lo..hi; characters are printable ASCII without the space.
# Modes:
#   random - any printable characters, '#' and digits included
#   hashy  - words made mostly of '#' and digits, like "3#", "12#ab", "#0#"
#   empty  - about half of the words are empty (written "0#")
#   digend - words that end with 1 to 3 digits, like "Pune411", "B-12"
#   letters- words of letters only (no '#', no digit)
# The caller keeps the encoding within 3 * 10^5 characters.
import random
import string
import sys

args = sys.stdin.readline().split()
seed, k, lo, hi = (int(x) for x in args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
PRINTABLE = [chr(c) for c in range(33, 127)]
HASHY = list("#0123456789#") + ["#"] * 4 + ["a", "b"]
CITIES = ["Pune", "Nagpur", "Delhi", "Agra", "Kota", "Surat", "Bhopal", "Patna", "Ranchi", "Mysuru"]


def word():
    length = rng.randint(lo, hi)
    if mode == "hashy":
        return "".join(rng.choice(HASHY) for _ in range(length))
    if mode == "empty" and rng.random() < 0.5:
        return ""
    if mode == "digend":
        base = rng.choice(CITIES)
        digits = "".join(rng.choice(string.digits) for _ in range(rng.randint(1, 3)))
        w = base + "-" * rng.randint(0, 1) + digits
        return w[-length:] if 0 < length < len(w) else w
    if mode == "letters":
        return "".join(rng.choice(string.ascii_letters) for _ in range(length))
    return "".join(rng.choice(PRINTABLE) for _ in range(length))


words = [word() for _ in range(k)]
print("".join(f"{len(w)}#{w}" for w in words))
