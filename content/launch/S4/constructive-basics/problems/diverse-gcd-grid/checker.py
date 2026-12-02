import re
import sys
from math import gcd

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (r, c): if r = c = 1 the only right output is the single token 0 (1 card is the
# badge of its row and of its column, so 2 different badges are impossible). Otherwise the output
# must be r * c positive integers (no signs, no leading zeros, at most 10^9), read row by row; the
# r row gcds and the c column gcds must be r + c different numbers, and the largest of them must be
# exactly r + c, the smallest possible (r + c different positive integers cannot all be below r + c).
# Tokens are read in order; how they are split over lines does not matter.
POS = re.compile(r"[1-9]\d*")


def reject(message):
    print(message)
    sys.exit(1)


def main():
    try:
        data = open(sys.argv[1]).read().split()
        got = open(sys.argv[3]).read().split()
    except Exception as e:
        reject(f"cannot read the files: {e}")
    t = int(data[0])
    g = 0
    for tc in range(1, t + 1):
        r, c = int(data[2 * tc - 1]), int(data[2 * tc])
        if g >= len(got):
            reject(f"test {tc}: the output ended early")
        if r == 1 and c == 1:
            if got[g] != "0":
                reject(f"test {tc}: a 1 x 1 board has no answer, expected 0, got {got[g][:20]!r}")
            g += 1
            continue
        if got[g] == "0":
            reject(f"test {tc}: printed 0, but a {r} x {c} board has an answer")
        cells = got[g:g + r * c]
        g += r * c
        if len(cells) != r * c:
            reject(f"test {tc}: expected {r * c} cards, the output ended early")
        vals = []
        for v in cells:
            if not POS.fullmatch(v) or len(v) > 10 or int(v) > 10**9:
                reject(f"test {tc}: {v[:25]!r} is not a positive integer up to 10^9")
            vals.append(int(v))
        badges = []
        for i in range(r):
            x = 0
            for j in range(c):
                x = gcd(x, vals[i * c + j])
            badges.append(x)
        for j in range(c):
            x = 0
            for i in range(r):
                x = gcd(x, vals[i * c + j])
            badges.append(x)
        if len(set(badges)) != r + c:
            seen = {}
            for k, b in enumerate(badges):
                if b in seen:
                    def name(q):
                        return f"row {q + 1}" if q < r else f"column {q - r + 1}"
                    reject(f"test {tc}: {name(seen[b])} and {name(k)} both have the gcd {b}")
                seen[b] = k
        if max(badges) != r + c:
            reject(f"test {tc}: the largest gcd is {max(badges)}, but {r + c} is possible")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
