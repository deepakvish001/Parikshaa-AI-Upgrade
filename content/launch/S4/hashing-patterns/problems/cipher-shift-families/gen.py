# Args: seed n maxlen mode. Prints one test: n, then n lowercase words, 1 per line.
# Size note: the stated limits are n <= 10^5, word length <= 20 and a total length of at most 7 * 10^5,
# so the largest input is about 800 KB. Tests with 10^5 words use lengths up to 6 or 7 (maxlen 6 or 7);
# tests with longer words use fewer of them, so the total stays under 7 * 10^5.
# mode:
#   rand  - random lengths 1..maxlen, random letters (almost every word is its own family)
#   fam   - a few base words; every word is a base word shifted by a random amount (big families)
#   same  - every word is the same base word shifted by a random amount (1 family)
#   trap  - offset lists that look the same when their numbers are written without a separator,
#           such as 1, 12 and 11, 2 (catches a key glued from numbers like "112")
#   wrap  - words that use letters near both ends of the alphabet, shifted so that z wraps to a
#           (catches a negative remainder in C++ or Java)
#   perm  - the same offsets from the first letter in different orders (catches a key built from
#           sorted offsets, a set of offsets or their sum)
#   long  - every word has length exactly maxlen, random letters (all words are compared in a slow scan)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxlen = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)
A = "abcdefghijklmnopqrstuvwxyz"


def shift(w, k):
    return "".join(A[(ord(c) - 97 + k) % 26] for c in w)


def rand_word(lo, hi):
    return "".join(rng.choice(A) for _ in range(rng.randint(lo, hi)))


def from_offsets(offs):
    first = rng.randrange(26)
    return A[first] + "".join(A[(first + o) % 26] for o in offs)


def splits(digits, limit=200):
    """All ways to cut a digit string into numbers 0..25 without leading zeros (at most limit ways)."""
    out = []

    def go(pos, cur):
        if len(out) >= limit:
            return
        if pos == len(digits):
            out.append(list(cur))
            return
        for ln in (1, 2):
            part = digits[pos:pos + ln]
            if len(part) < ln or (ln == 2 and part[0] == "0") or int(part) > 25:
                continue
            cur.append(int(part))
            go(pos + ln, cur)
            cur.pop()

    go(0, [])
    return out


words = []
if mode == "rand":
    words = [rand_word(1, maxlen) for _ in range(n)]
elif mode == "fam":
    bases = [rand_word(1, maxlen) for _ in range(rng.randint(2, 8))]
    words = [shift(rng.choice(bases), rng.randrange(26)) for _ in range(n)]
elif mode == "same":
    base = rand_word(1, maxlen)
    words = [shift(base, rng.randrange(26)) for _ in range(n)]
elif mode == "trap":
    while len(words) < n:
        dl = rng.randint(2, max(2, min(2 * (maxlen - 1), 12)))
        digits = "".join(rng.choice("1112") for _ in range(dl))
        for offs in splits(digits, 12):
            if 1 + len(offs) <= maxlen and len(words) < n:
                for _ in range(rng.randint(1, 2)):
                    if len(words) < n:
                        words.append(from_offsets(offs))
    rng.shuffle(words)
elif mode == "wrap":
    bases = []
    for _ in range(rng.randint(2, 6)):
        L = rng.randint(2, maxlen)
        bases.append("".join(rng.choice("abcxyz") for _ in range(L)))
    words = [shift(rng.choice(bases), rng.randrange(26)) for _ in range(n)]
elif mode == "perm":
    offs = [rng.sample(range(1, 26), maxlen - 1) for _ in range(3)]
    for _ in range(n):
        o = list(rng.choice(offs))
        rng.shuffle(o)
        words.append(from_offsets(o))
elif mode == "long":
    words = [rand_word(maxlen, maxlen) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + "\n".join(words) + "\n")
