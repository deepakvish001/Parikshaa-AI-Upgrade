import sys

# Run as: checker.py input expected output. Exit 0 accepts, exit 1 rejects.
# For every case the checker decides by itself whether a line exists: k <= n(n-1)/2.
# If not, the output must be -1. Otherwise any line is accepted: exactly n integers that
# use every number 1..n once, with exactly k pairs i < j where the earlier number is bigger.
# The pairs are counted with a Fenwick tree in O(n log n). Tokens may be split over lines.


def reject(message):
    print(message)
    sys.exit(1)


def inversions(p, n):
    tree = [0] * (n + 1)
    seen = 0
    total = 0
    for v in p:
        # how many values already placed are <= v
        small = 0
        i = v
        while i > 0:
            small += tree[i]
            i -= i & -i
        total += seen - small
        seen += 1
        i = v
        while i <= n:
            tree[i] += 1
            i += i & -i
    return total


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
        exists = k <= n * (n - 1) // 2
        if g >= len(got):
            reject(f"case {c}: the output ended early")
        if got[g] == "-1":
            if exists:
                reject(f"case {c}: printed -1, but a line with {k} pairs exists")
            g += 1
            continue
        if not exists:
            reject(f"case {c}: {n} students make at most {n * (n - 1) // 2} pairs, so the answer is -1")
        if g + n > len(got):
            reject(f"case {c}: expected {n} numbers, the output ended early")
        p = []
        used = [False] * (n + 1)
        for tok in got[g:g + n]:
            try:
                v = int(tok)
            except ValueError:
                reject(f"case {c}: {tok[:20]!r} is not an integer")
            if not 1 <= v <= n:
                reject(f"case {c}: the number {v} is outside 1..{n}")
            if used[v]:
                reject(f"case {c}: the number {v} appears twice")
            used[v] = True
            p.append(v)
        g += n
        inv = inversions(p, n)
        if inv != k:
            reject(f"case {c}: the line has {inv} out-of-order pairs, not {k}")
    if g != len(got):
        reject("extra output after the last case")
    sys.exit(0)


main()
