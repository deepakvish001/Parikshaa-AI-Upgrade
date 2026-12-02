import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test the checker decides by itself: a line exists for every n except 2 and 3, where
# the only accepted output is -1. Otherwise the output must be n integers, each written without
# signs or leading zeros, each from 1 to n, all different, and every 2 neighbours must differ by
# at least 2. Tokens are read in order; line breaks do not matter.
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
    for c in range(1, t + 1):
        n = int(data[c])
        possible = n not in (2, 3)
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1":
            if possible:
                reject(f"test {c}: printed -1, but a line of {n} exists")
            g += 1
            continue
        if not possible:
            reject(f"test {c}: no line of {n} exists, the answer is -1")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} roll numbers, got {len(vals)}")
        seen = [False] * (n + 1)
        prev = None
        for i, v in enumerate(vals, 1):
            if not POS.fullmatch(v):
                reject(f"test {c}: {v[:25]!r} is not a positive integer")
            x = int(v)
            if x > n:
                reject(f"test {c}: roll number {x} is outside 1..{n}")
            if seen[x]:
                reject(f"test {c}: roll number {x} stands twice")
            seen[x] = True
            if prev is not None and abs(x - prev) < 2:
                reject(f"test {c}: {prev} and {x} stand side by side at places {i - 1} and {i}")
            prev = x
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
