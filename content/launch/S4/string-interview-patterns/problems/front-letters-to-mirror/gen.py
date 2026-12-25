# Args: seed n mode [k] [m]. Prints one test: n, then a boat name of n lowercase letters.
# The new name has up to 2n - 1 = 9999 letters, so every output stays small.
# mode:
#   rand k     - random letters from the first k letters of the alphabet
#   same       - 1 letter n times: already a mirror, 0 letters added
#   lastdiff   - n - 1 equal letters, then 1 different letter: the longest mirror start has n - 1 letters
#   palin k    - the whole name is a random mirror over k letters: 0 letters added
#   prefix k m - a random mirror of m letters over k letters, then random letters over k letters
#   suffix k m - random letters (k is not used), then a mirror of m letters at the END (a long mirror end,
#                a short mirror start: catches adding letters at the back)
#   thue       - the Thue-Morse word abbabaab... (a start of 2^11 letters and its reverse have the same
#                polynomial hash modulo 2^64 but are different: catches hashing that relies on overflow)
#   cycle      - abc...zabc...: no mirror start longer than 1 letter, n - 1 letters added (the longest output)
#   trap k     - k letters a, 1 letter b, then a's: the mirror start a^k b a^k when it fits
#   almost k   - a mirror of n - 1 letters over k letters, then 1 more random letter
import random
import sys

args = sys.stdin.readline().split()
seed, n, mode = int(args[0]), int(args[1]), args[2]
k = int(args[3]) if len(args) > 3 else 0
m = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
AL = "abcdefghijklmnopqrstuvwxyz"


def mirror(length, letters):
    half = [rng.choice(letters) for _ in range((length + 1) // 2)]
    return half + half[::-1][length % 2:]


if mode == "rand":
    s = [rng.choice(AL[:k]) for _ in range(n)]
elif mode == "same":
    s = [rng.choice(AL)] * n
elif mode == "lastdiff":
    a, b = rng.sample(AL, 2)
    s = [a] * (n - 1) + [b]
elif mode == "palin":
    s = mirror(n, AL[:k])
elif mode == "prefix":
    s = mirror(m, AL[:k]) + [rng.choice(AL[:k]) for _ in range(n - m)]
elif mode == "suffix":
    s = [rng.choice(AL) for _ in range(n - m)] + mirror(m, AL[:2])
elif mode == "thue":
    s = ["ab"[bin(i).count("1") % 2] for i in range(n)]
elif mode == "cycle":
    off = rng.randrange(26)
    s = [AL[(i + off) % 26] for i in range(n)]
elif mode == "trap":
    s = ["a"] * k + ["b"] + ["a"] * (n - k - 1)
elif mode == "almost":
    s = mirror(n - 1, AL[:k]) + [rng.choice(AL[:k])]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n{''.join(s)}\n")
