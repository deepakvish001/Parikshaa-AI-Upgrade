import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[:2]
    col = data[2:]

    def rent(lo, hi):
        first = {}
        last = {}
        for p in range(lo, hi):
            first.setdefault(col[p], p)
            last[col[p]] = p
        return sum(last[c] - first[c] for c in first)

    cuts = [0, n]
    for _ in range(k - 1):
        best = None
        for lo, hi in zip(cuts, cuts[1:]):
            whole = rent(lo, hi)
            for m in range(lo + 1, hi):
                gain = whole - rent(lo, m) - rent(m, hi)
                if best is None or gain > best[0]:
                    best = (gain, m)
        if best:
            cuts = sorted(cuts + [best[1]])
    print(sum(rent(lo, hi) for lo, hi in zip(cuts, cuts[1:])))


main()
