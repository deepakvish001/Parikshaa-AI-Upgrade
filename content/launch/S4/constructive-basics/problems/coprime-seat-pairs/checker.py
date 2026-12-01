import re
import sys
from math import gcd

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every quiz night (n, x, y) the checker decides itself: a pairing exists exactly when
# gcd(x, y) = 1 and x + y is odd (1 odd and 1 even friend). If none exists, the next token must
# be -1. Otherwise the next 2n tokens are read as n teams (a, b): every token is an integer in
# 1..2n written without signs or leading zeros, every token 1..2n is used exactly once, every team
# has gcd 1, and 1 of the teams is {x, y} in either order. Tokens may be split over lines in any
# way; extra or missing tokens reject.
NUM = re.compile(r"[1-9]\d*")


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
    for c in range(1, t + 1):
        n, x, y = int(data[3 * c - 2]), int(data[3 * c - 1]), int(data[3 * c])
        exists = gcd(x, y) == 1 and (x + y) % 2 == 1
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1" and not exists:
            g += 1
            continue
        if got[g] == "-1":
            reject(f"test {c}: printed -1, but the teams can be made")
        if not exists:
            reject(f"test {c}: no pairing exists (friends {x} and {y}), -1 is expected")
        toks = got[g:g + 2 * n]
        g += 2 * n
        if len(toks) != 2 * n:
            reject(f"test {c}: expected {2 * n} tokens, got {len(toks)}")
        seen = [False] * (2 * n + 1)
        friends = False
        for i in range(0, 2 * n, 2):
            pair = []
            for tok in toks[i:i + 2]:
                if not NUM.fullmatch(tok) or len(tok) > 7 or int(tok) > 2 * n:
                    reject(f"test {c}: {tok[:25]!r} is not a token in 1..{2 * n}")
                v = int(tok)
                if seen[v]:
                    reject(f"test {c}: token {v} is used twice")
                seen[v] = True
                pair.append(v)
            a, b = pair
            if gcd(a, b) != 1:
                reject(f"test {c}: the team {a} {b} has gcd {gcd(a, b)}")
            if {a, b} == {x, y}:
                friends = True
        if not friends:
            reject(f"test {c}: the friends {x} and {y} are not in 1 team")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
