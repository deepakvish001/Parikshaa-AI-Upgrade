import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    # Sort (weight, position) pairs: lighter first, and on equal weight the smaller position first.
    pairs = sorted((w[i], i + 1) for i in range(n))
    take = [False] * (n + 1)   # take[p]: does parcel p go on the van?
    for j in range(k):
        wt, p = pairs[j]
        take[p] = True   # viz: pick
    # Walk the shelf from position 1 to n, so the positions come out in increasing order.
    out = []
    for p in range(1, n + 1):
        if take[p]:
            out.append(p)   # viz: emit
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
