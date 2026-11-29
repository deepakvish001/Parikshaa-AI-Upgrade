import sys
from bisect import bisect_left

out = []
tree = []


def prefix(j):
    # number of marked places in 1..j
    s = 0
    while j > 0:
        s += tree[j]
        j -= j & -j
    return s


def bump(j, n):
    while j <= n:
        tree[j] += 1
        j += j & -j


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    vals = list(map(int, data[1:1 + n]))
    # Python has no order statistics tree. Read everything first, sort a copy, and give each
    # value its place 1..n in sorted order. tree is a Fenwick tree over the places: it counts
    # how many earlier values sit at a place below p.
    srt = sorted(vals)
    tree.extend([0] * (n + 1))
    for i in range(n):
        v = vals[i]
        p = bisect_left(srt, v) + 1
        out.append(prefix(p - 1))                                              # viz: count
        bump(p, n)                                                             # viz: add
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
