import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, t, a, kind = A[0], A[1], A[2], A[3]
out = [str(t)]


def word(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


for _ in range(t):
    if kind == "late":
        # the longer stop word begins earlier but is complete only later
        long = word("abc", 4, 9)
        i = rng.randint(1, len(long) - 2)
        short = long[i:i + rng.randint(1, len(long) - 1 - i)]
        text = word("de_", 1, a) + long + word("abc_", 0, a)
        stops = [long, short, "zz"]
        rng.shuffle(stops)
        big = rng.choice([1, 2, 12])
    elif kind == "end":
        stops = ["".join(rng.choice("ab") for _ in range(19)) + "c" for _ in range(5)]
        text = "".join(rng.choice("ab") for _ in range(a - 20)) + stops[3]
        big = 1
    elif kind == "none":
        stops = ["".join(rng.choice("ab") for _ in range(19)) + "c" for _ in range(5)]
        text = "".join(rng.choice("ab_.") for _ in range(a))
        big = 3
    else:
        letters = {"two": "ab", "three": "abc", "wide": "abcdefgh_."}[kind]
        text = word(letters, 1, a)
        stops = [word(letters, 1, rng.choice([2, 4, 6])) for _ in range(rng.randint(1, 5))]
        big = rng.choice([1, 2, 4])
    pieces, at = [], 0
    while at < len(text):
        step = rng.randint(1, big)
        pieces.append(text[at:at + step])
        at += step
    out += ["%d %d" % (len(pieces), len(stops)), " ".join(pieces), " ".join(stops)]
print("\n".join(out))
