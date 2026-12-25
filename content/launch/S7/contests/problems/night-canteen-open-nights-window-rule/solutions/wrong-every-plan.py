import sys


def main():
    data = sys.stdin.read().split()
    n, w, lo, hi = map(int, data[:4])
    v = [int(x) for x in data[4:]]
    best = None
    for plan in range(1 << n):
        bits = [(plan >> i) & 1 for i in range(n)]
        if all(lo <= sum(bits[s:s + w]) <= hi for s in range(n - w + 1)):
            total = sum(x for x, b in zip(v, bits) if b)
            if best is None or total > best:
                best = total
    print(best)


main()
