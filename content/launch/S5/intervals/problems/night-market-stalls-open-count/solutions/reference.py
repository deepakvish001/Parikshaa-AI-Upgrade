import sys
from bisect import bisect_right


def stalls_open(stalls, moments):
    # A stall [l, r) is open at moment p exactly when l <= p < r.
    # open(p) = #(l <= p) - #(r <= p): every stall that has closed by p (r <= p) also
    # opened by p (l < r <= p), so subtracting leaves the stalls that opened and are still open.
    starts = sorted(l for l, r in stalls)
    ends = sorted(r for l, r in stalls)
    res = []
    for p in moments:
        opened = bisect_right(starts, p)
        closed = bisect_right(ends, p)
        res.append(opened - closed)  # viz: ask
    return res


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    stalls = [(int(data[2 + 2 * k]), int(data[3 + 2 * k])) for k in range(n)]
    moments = [int(x) for x in data[2 + 2 * n:2 + 2 * n + q]]
    sys.stdout.write("\n".join(map(str, stalls_open(stalls, moments))) + "\n")


main()
