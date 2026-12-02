import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (n, k) the checker decides itself: an answer exists exactly when k <= n
# (MEX = k needs the k different values 0..k - 1). If none exists, the next token must be -1.
# Otherwise the next n tokens must be integers written without signs or leading zeros, each in
# 0..10^9, and the smallest non-negative integer missing from them must be exactly k.
# Tokens may be split over lines in any way; extra or missing tokens reject.
NUM = re.compile(r"0|[1-9]\d*")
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
        n, k = int(data[2 * c - 1]), int(data[2 * c])
        exists = k <= n
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1" and not exists:
            g += 1
            continue
        if not exists:
            reject(f"test {c}: k = {k} > n = {n}, so no answer exists and -1 is expected")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} numbers, got {len(vals)}")
        seen = set()
        for v in vals:
            if not NUM.fullmatch(v) or len(v) > 10:
                reject(f"test {c}: {v[:25]!r} is not an integer in 0..10^9")
            x = int(v)
            if x > LIM:
                reject(f"test {c}: the number {x} is above 10^9")
            seen.add(x)
        m = 0
        while m in seen:
            m += 1
        if m != k:
            reject(f"test {c}: the first missing number is {m}, not {k}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
