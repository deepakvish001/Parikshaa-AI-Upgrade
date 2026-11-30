# Args: seed n mode. Prints one test: n, then n full names, 1 per line.
# A name is 1 to 4 words; a word is an uppercase letter and then 0 to 11 lowercase letters;
# words are separated by 1 space; a name has at most 40 characters.
# Modes:
#   small    - common first names and 6 surnames, 1 to 3 words (many families; the brute checks these)
#   random   - random words, about n / 4 different surnames
#   one      - every name has the same surname
#   distinct - every surname is new
#   single   - about half the names are 1 word (the surname is the whole name)
#   prefix   - surnames that are prefixes of each other (Shah, Shahane, Shahi, ...)
#   middle   - 3-word names whose middle word is also a surname
#   long     - names of 4 words, close to 40 characters
import random
import string
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
FIRST = ["Asha", "Ravi", "Meera", "Kabir", "Neha", "Arjun", "Isha", "Vikram", "Diya", "Rohan", "Anil", "Sana"]
SUR = ["Rao", "Shah", "Patil", "Iyer", "Singh", "Das"]
PREFIX = ["Sha", "Shah", "Shahane", "Shahi", "Shahid", "Shahu"]


def word(lo=2, hi=8):
    k = rng.randint(lo, hi)
    return rng.choice(string.ascii_uppercase) + "".join(rng.choice(string.ascii_lowercase) for _ in range(k - 1))


pool = [word() for _ in range(max(1, n // 4))]
names = []
for i in range(n):
    if mode == "small":
        parts = [rng.choice(FIRST)] + [rng.choice(SUR) for _ in range(rng.randint(0, 2))]
    elif mode == "one":
        parts = [rng.choice(FIRST), "Kulkarni"]
    elif mode == "distinct":
        parts = [rng.choice(FIRST), word(3, 10)]
    elif mode == "single":
        parts = [word(1, 12)] if rng.random() < 0.5 else [rng.choice(FIRST), rng.choice(pool)]
    elif mode == "prefix":
        parts = [rng.choice(FIRST), rng.choice(PREFIX)]
    elif mode == "middle":
        parts = [rng.choice(FIRST), rng.choice(SUR), rng.choice(SUR)]
    elif mode == "long":
        parts = [word(8, 9) for _ in range(4)]
    else:
        parts = [word(2, 7) for _ in range(rng.randint(0, 2))] + [rng.choice(pool)]
    names.append(" ".join(parts)[:40].rstrip())
if mode == "distinct":
    seen = set()
    fixed = []
    for nm in names:
        first, last = nm.split(" ")
        while last in seen:
            last = word(3, 10)
        seen.add(last)
        fixed.append(first + " " + last)
    names = fixed
print("\n".join([str(n)] + names))
