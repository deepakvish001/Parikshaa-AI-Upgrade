import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, need = data[:3]
    slots = data[3:]
    first = [(slots[2 * i], slots[2 * i + 1]) for i in range(n)]
    second = [(slots[2 * i], slots[2 * i + 1]) for i in range(n, n + m)]
    lengths = []
    for a, b in first:
        for c, d in second:
            common = min(b, d) - max(a, c)
            if common >= need:
                lengths.append(common)
    print(len(lengths), sum(lengths))


main()
