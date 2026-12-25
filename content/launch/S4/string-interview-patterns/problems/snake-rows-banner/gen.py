# Args: seed t n kmode chars lens. Prints one test: "t", then t lines "k s".
# n is the length of every text (lens = fix) or the largest length (lens = var: random 1..n).
# The generator stops adding texts when all texts together would pass 8 * 10^5 characters.
# kmode (the number of rows k for each text of length L):
#   one   - k = 1: the text is read as it is
#   two   - k = 2
#   small - k random in 2..5
#   rand  - k random in 1..L + 2
#   n     - k = L: every character on its own row, read in order
#   over  - k random in L + 1..10^6: more rows than characters
#   max   - k = 10^6
#   half  - k = L // 2 + 1 (many rows and long texts: the slow "scan the text for every row" idea)
#   nm1   - k = max(1, L - 1): the snake turns back only for the last character
#   sqrt  - k about the square root of L
# chars (the characters of the texts; never a space):
#   upper - capital letters
#   mixed - any character with a code from 33 to 126
#   abc   - the text a, b, c, ..., z, a, b, ... so a misplaced character is easy to see
#   same  - every character the same
import random
import sys

args = sys.stdin.readline().split()
seed, t, n = int(args[0]), int(args[1]), int(args[2])
kmode = args[3] if len(args) > 3 else "rand"
chars = args[4] if len(args) > 4 else "upper"
lens = args[5] if len(args) > 5 else "fix"
rng = random.Random(seed)
TOTAL = 800000
KMAX = 10**6


def text(L):
    if chars == "upper":
        return "".join(rng.choice("ABCDEFGHIJKLMNOPQRSTUVWXYZ") for _ in range(L))
    if chars == "mixed":
        return "".join(chr(rng.randint(33, 126)) for _ in range(L))
    if chars == "abc":
        return "".join(chr(97 + i % 26) for i in range(L))
    c = rng.choice("XYZ#7")
    return c * L


def rows(L):
    if kmode == "one":
        return 1
    if kmode == "two":
        return 2
    if kmode == "small":
        return rng.randint(2, 5)
    if kmode == "nm1":
        return max(1, L - 1)
    if kmode == "n":
        return L
    if kmode == "over":
        return rng.randint(L + 1, KMAX)
    if kmode == "max":
        return KMAX
    if kmode == "half":
        return L // 2 + 1
    if kmode == "sqrt":
        return max(1, int(L ** 0.5) + rng.randint(-1, 1))
    return rng.randint(1, L + 2)


lines = []
used = 0
for _ in range(t):
    L = n if lens == "fix" else rng.randint(1, n)
    if used + L > TOTAL:
        L = TOTAL - used
        if L < 1:
            break
    used += L
    lines.append(f"{rows(L)} {text(L)}")
sys.stdout.write(f"{len(lines)}\n" + "\n".join(lines) + "\n")
