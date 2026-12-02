import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every trip the checker decides by itself. A split exists exactly when
# (n >= k and n - k is even: all odd) or (n >= 2k and n is even: all even).
# NO is accepted only when no split exists. YES must be followed by k positive integers
# (no signs, no leading zeros) that add up to n and are all odd or all even.
# Tokens are read in order; line breaks do not matter.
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
    for c in range(t):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        possible = (n >= k and (n - k) % 2 == 0) or (n >= 2 * k and n % 2 == 0)
        if g >= len(got):
            reject(f"trip {c + 1}: the output ended early")
        word = got[g]
        g += 1
        if word == "NO":
            if possible:
                reject(f"trip {c + 1}: printed NO, but {n} students fit in {k} coaches")
            continue
        if word != "YES":
            reject(f"trip {c + 1}: expected YES or NO, got {word[:25]!r}")
        if not possible:
            reject(f"trip {c + 1}: printed YES, but no split of {n} into {k} exists")
        vals = got[g:g + k]
        g += k
        if len(vals) != k:
            reject(f"trip {c + 1}: expected {k} counts, got {len(vals)}")
        nums = []
        for v in vals:
            if not POS.fullmatch(v):
                reject(f"trip {c + 1}: {v[:25]!r} is not a positive integer")
            nums.append(int(v))
        if sum(nums) != n:
            reject(f"trip {c + 1}: the counts add up to {sum(nums)}, not {n}")
        if len({x % 2 for x in nums}) != 1:
            reject(f"trip {c + 1}: the counts mix odd and even")
    if g != len(got):
        reject("extra output after the last trip")
    sys.exit(0)


main()
