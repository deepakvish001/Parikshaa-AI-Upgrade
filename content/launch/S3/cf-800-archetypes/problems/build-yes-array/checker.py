import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (n, s): an answer exists exactly when s >= n(n+1)/2. Then the output must
# be n integers, each a positive integer written without signs or leading zeros, all
# different, with sum exactly s. Otherwise the output must be -1. Tokens are read in order.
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
        n, s = int(data[2 * c - 1]), int(data[2 * c])
        possible = s >= n * (n + 1) // 2
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1":
            if possible:
                reject(f"test {c}: printed -1, but an answer exists")
            g += 1
            continue
        if not possible:
            reject(f"test {c}: no answer exists, expected -1")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} amounts")
        for v in vals:
            if not POS.fullmatch(v):
                reject(f"test {c}: {v[:25]!r} is not a positive integer")
        nums = [int(v) for v in vals]
        if len(set(nums)) != n:
            reject(f"test {c}: 2 winners get the same amount")
        if sum(nums) != s:
            reject(f"test {c}: the amounts add up to {sum(nums)}, not {s}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
