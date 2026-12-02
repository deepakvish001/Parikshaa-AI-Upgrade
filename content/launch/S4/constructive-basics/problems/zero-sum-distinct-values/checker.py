import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test n the checker decides itself: an answer exists exactly when n >= 2.
# If none exists, the next token must be -1. Otherwise the next n tokens must be integers
# written without a plus sign or leading zeros, each in -10^9..10^9, none equal to 0,
# all different, with sum exactly 0. Tokens may be split over lines in any way; extra or
# missing tokens reject.
INT = re.compile(r"-?[1-9]\d*|0")
LIM = 10**9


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
        n = int(data[c])
        exists = n >= 2
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1" and not exists:
            g += 1
            continue
        if not exists:
            reject(f"test {c}: n = 1, so no answer exists and -1 is expected")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} entries, got {len(vals)}")
        nums = []
        for v in vals:
            if not INT.fullmatch(v) or len(v) > 12:
                reject(f"test {c}: {v[:25]!r} is not an integer")
            x = int(v)
            if x == 0:
                reject(f"test {c}: an entry is 0")
            if not -LIM <= x <= LIM:
                reject(f"test {c}: the entry {x} is outside -10^9..10^9")
            nums.append(x)
        if len(set(nums)) != n:
            reject(f"test {c}: 2 entries are equal")
        if sum(nums) != 0:
            reject(f"test {c}: the entries add up to {sum(nums)}, not 0")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
