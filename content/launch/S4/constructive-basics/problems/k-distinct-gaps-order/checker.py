import re
import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every test (n, k) with 1 <= k < n an answer always exists. The output must hold
# exactly n integers for it: each from 1 to n, written without signs or leading zeros,
# all different (so they are an order of the tiles 1..n), and the n - 1 hops
# |p[i] - p[i+1]| must take exactly k different values. Tokens are read in order;
# how they are split over lines does not matter. -1 is always wrong.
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
        n, k = int(data[2 * c - 1]), int(data[2 * c])
        if g < len(got) and got[g] == "-1":
            reject(f"test {c}: printed -1, but an order always exists")
        vals = got[g:g + n]
        g += n
        if len(vals) != n:
            reject(f"test {c}: expected {n} tile numbers, the output ended early")
        for v in vals:
            if not POS.fullmatch(v):
                reject(f"test {c}: {v[:25]!r} is not a positive integer")
        p = [int(v) for v in vals]
        seen = [False] * (n + 1)
        for v in p:
            if v > n:
                reject(f"test {c}: tile {v} does not exist, the tiles are 1..{n}")
            if seen[v]:
                reject(f"test {c}: tile {v} is visited twice")
            seen[v] = True
        hops = {abs(p[i] - p[i + 1]) for i in range(n - 1)}
        if len(hops) != k:
            reject(f"test {c}: the hops take {len(hops)} different values, not {k}")
    if g != len(got):
        reject("extra output after the last test")
    sys.exit(0)


main()
