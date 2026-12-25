import sys


def total(h):
    return sum(max(0, b - a) for a, b in zip(h, h[1:]))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    h = [int(x) for x in data[1:n + 1]]
    best = total(h)
    heights = set(h) | {0}
    for i in range(n):
        keep = h[i]
        for value in heights:
            h[i] = value
            best = min(best, total(h))
        h[i] = keep
    print(best)


main()
