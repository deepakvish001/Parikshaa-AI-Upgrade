# Args: seed n m vmode. Prints one test: "n m", then n lines of m book numbers.
# Size note: the stated limits are n * m <= 2 * 10^5 and a[i][j] <= 10^6, but 2 * 10^5 numbers of
# 7 digits would be far over the 900 KB input (and output) cap. So the tests with about 2 * 10^5
# cells use numbers below 100 (vmode digit/small/dup/rowtop), and the tests with numbers up to
# 10^6 stop at about 9 * 10^4 cells.
# vmode (the book numbers):
#   digit   - random in 1..9
#   small   - random in 1..99
#   dup     - random in 1..3 (many equal numbers on a slant)
#   big     - random in 1..10^6
#   mixlen  - numbers with 1 to 7 digits mixed (catches ordering them as text)
#   nearmax - random in 999000..10^6 (the widest output)
#   max     - every number is 10^6
#   same    - every number is the same random value
#   sorted  - a = i + j + 1: every slant is already sorted, the wall must not change
#   rev     - a = n + m - i - j: every slant is in decreasing order (the anti-diagonals i + j
#             hold equal numbers, so sorting them changes nothing)
#   rowtop  - the slants that start in column 1 are already sorted, the slants that start in
#             row 1 (i < j) are in decreasing order, all numbers below 100
import random
import sys

args = sys.stdin.readline().split()
seed, n, m = int(args[0]), int(args[1]), int(args[2])
vmode = args[3] if len(args) > 3 else "small"
rng = random.Random(seed)
V = 10**6


def cell(i, j):
    if vmode == "digit":
        return rng.randint(1, 9)
    if vmode == "small":
        return rng.randint(1, 99)
    if vmode == "dup":
        return rng.randint(1, 3)
    if vmode == "big":
        return rng.randint(1, V)
    if vmode == "mixlen":
        return rng.randint(1, 10 ** rng.randint(1, 6))
    if vmode == "nearmax":
        return rng.randint(V - 1000, V)
    if vmode == "max":
        return V
    if vmode == "same":
        return same
    if vmode == "sorted":
        return min(V, i + j + 1)
    if vmode == "rev":
        return max(1, min(V, n + m - i - j))
    if vmode == "rowtop":
        if i >= j:
            return 1 + (i + j) % 99 if n + m > 99 else i + j + 1
        return 1 + (n + m - i - j) % 99 if n + m > 99 else n + m - i - j
    raise SystemExit("unknown vmode " + vmode)


same = rng.randint(1, V)
lines = [f"{n} {m}"]
for i in range(n):
    lines.append(" ".join(str(cell(i, j)) for j in range(m)))
sys.stdout.write("\n".join(lines) + "\n")
