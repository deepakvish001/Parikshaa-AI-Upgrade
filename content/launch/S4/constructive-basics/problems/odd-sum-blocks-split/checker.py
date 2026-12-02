import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test the checker decides from the input whether a split exists: with c odd entries,
# it exists exactly when c >= k and c - k is even. If not, the output must be NO. If it does,
# the output must be YES followed by exactly k integers r1 < r2 < ... < rk with r1 >= 1 and
# rk = n, and every booklet (the pages after the previous end up to r_j) must have an odd
# total. YES and NO may be in any letter case. Tokens are read in order.
INT = re.compile(r"[1-9]\d*")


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
    pos = 1
    g = 0
    for c in range(1, t + 1):
        n, k = int(data[pos]), int(data[pos + 1])
        a = [int(x) for x in data[pos + 2:pos + 2 + n]]
        pos += 2 + n
        odd = sum(1 for x in a if x % 2 != 0)
        exists = odd >= k and (odd - k) % 2 == 0
        if g >= len(got):
            reject(f"test {c}: the output ended early")
        word = got[g].upper()
        g += 1
        if word == "NO":
            if exists:
                reject(f"test {c}: printed NO, but a split into {k} odd booklets exists")
            continue
        if word != "YES":
            reject(f"test {c}: expected YES or NO, got {got[g - 1][:20]!r}")
        if not exists:
            reject(f"test {c}: printed YES, but no split exists ({odd} odd entries, k = {k})")
        ends = got[g:g + k]
        g += k
        if len(ends) != k:
            reject(f"test {c}: expected {k} right ends")
        for v in ends:
            if not INT.fullmatch(v):
                reject(f"test {c}: {v[:25]!r} is not a positive integer")
        r = [int(v) for v in ends]
        prev = 0
        for j, e in enumerate(r, 1):
            if e <= prev:
                reject(f"test {c}: the right ends must increase, but booklet {j} ends at {e}")
            if e > n:
                reject(f"test {c}: booklet {j} ends at page {e}, there are only {n} pages")
            if sum(a[prev:e]) % 2 == 0:
                reject(f"test {c}: booklet {j} (pages {prev + 1} to {e}) has an even total")
            prev = e
        if prev != n:
            reject(f"test {c}: the last booklet ends at page {prev}, not at page {n}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
