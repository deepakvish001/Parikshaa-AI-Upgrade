import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test the checker decides by itself: with n = 1 the only answer is -1. With n >= 2
# any plan is accepted: n integers, each written without signs or leading zeros, each from 1 to
# n, all different, and the i-th one is not i. Tokens are read in order; line breaks do not matter.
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
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1":
            if n >= 2:
                reject(f"test {c}: printed -1, but {n} students always have a plan")
            g += 1
            continue
        if n == 1:
            reject(f"test {c}: 1 student can only get their own copy, the answer is -1")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} roll numbers, got {len(vals)}")
        seen = [False] * (n + 1)
        for i, v in enumerate(vals, 1):
            if not POS.fullmatch(v):
                reject(f"test {c}: {v[:25]!r} is not a positive integer")
            x = int(v)
            if x > n:
                reject(f"test {c}: copy {x} is outside 1..{n}")
            if seen[x]:
                reject(f"test {c}: copy {x} is given to 2 students")
            seen[x] = True
            if x == i:
                reject(f"test {c}: student {i} checks their own copy")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
