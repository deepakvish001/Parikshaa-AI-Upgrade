import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    pieces = [(1, n, 0)]
    for k in range(q):
        l, r, g = data[2 + 3 * k:5 + 3 * k]
        parts = [(l, r, g)]
        for a, b, who in pieces:
            if a < l:
                parts.append((a, min(b, l - 1), who))
            if b > r:
                parts.append((max(a, r + 1), b, who))
        parts.sort()
        pieces = [parts[0]]
        for a, b, who in parts[1:]:
            if who == pieces[-1][2]:
                pieces[-1] = (pieces[-1][0], b, who)
            else:
                pieces.append((a, b, who))
        print(len(pieces), sum(b - a + 1 for a, b, who in pieces if who == g))


main()
