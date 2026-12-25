import sys


def calmest_block(n, k, readings):
    # readings[0] belongs to house 1. Return (first house, out-of-order pairs).
    values = sorted(set(readings))
    place = {v: i + 1 for i, v in enumerate(values)}
    rank = [place[v] for v in readings]
    size = len(values)
    tree = [0] * (size + 1)

    def add(at, value):
        while at <= size:
            tree[at] += value
            at += at & -at

    def upto(at):
        s = 0
        while at > 0:
            s += tree[at]
            at -= at & -at
        return s

    pairs = 0
    best = None
    start = 1
    for i in range(n):
        inside = min(i, k - 1)
        if i >= k:
            old = rank[i - k]
            add(old, -1)
            pairs -= sum(1 for y in rank[i - k + 1:i] if y < old)
        pairs += sum(1 for y in rank[i - inside:i] if y > rank[i])
        add(rank[i], 1)  # viz: slide
        if i >= k - 1 and (best is None or pairs < best):
            best = pairs
            start = i - k + 2
    return start, best


def main():
    d = list(map(int, sys.stdin.buffer.read().split()))
    n, k = d[0], d[1]
    print(*calmest_block(n, k, d[2:2 + n]))


main()
