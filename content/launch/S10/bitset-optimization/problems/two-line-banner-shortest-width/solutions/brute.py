import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    words = data[1:1 + n]
    best = None
    for mask in range(1 << n):
        widths = []
        for side in (0, 1):
            line = [words[i] for i in range(n) if (mask >> i & 1) == side]
            widths.append(sum(line) + max(len(line) - 1, 0))
        if best is None or max(widths) < best:
            best = max(widths)
    print(best)


main()
