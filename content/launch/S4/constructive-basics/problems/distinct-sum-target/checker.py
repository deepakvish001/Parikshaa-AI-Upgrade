import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (n, s) the checker decides by itself: n different numbers from 1 to 10^9 can
# add up to s exactly when n(n+1)/2 <= s <= n * 10^9 - n(n-1)/2 (the n smallest and the n
# largest possible tickets). Then the output must be n integers, each written without signs or
# leading zeros, each at most 10^9, all different, with sum exactly s. Otherwise it must be -1.
# Tokens are read in order; line breaks do not matter.
POS = re.compile(r"[1-9]\d*")
CAP = 10**9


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
        possible = n * (n + 1) // 2 <= s <= n * CAP - n * (n - 1) // 2
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        if got[g] == "-1":
            if possible:
                reject(f"test {c}: printed -1, but {n} tickets with total {s} exist")
            g += 1
            continue
        if not possible:
            reject(f"test {c}: no {n} different tickets add up to {s}, the answer is -1")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} ticket numbers, got {len(vals)}")
        seen = set()
        total = 0
        for v in vals:
            if not POS.fullmatch(v) or len(v) > 10:
                reject(f"test {c}: {v[:25]!r} is not a ticket number from 1 to 10^9")
            x = int(v)
            if x > CAP:
                reject(f"test {c}: ticket {x} is more than 10^9")
            if x in seen:
                reject(f"test {c}: ticket {x} is printed twice")
            seen.add(x)
            total += x
        if total != s:
            reject(f"test {c}: the tickets add up to {total}, not {s}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
