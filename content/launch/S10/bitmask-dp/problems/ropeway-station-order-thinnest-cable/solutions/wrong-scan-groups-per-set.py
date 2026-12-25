import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    groups = [(int(s[::-1], 2), int(c)) for s, c in zip(data[2::2], data[3::2])]
    size = 1 << n
    best = [0] * size
    for mask in range(1, size):
        load = 0
        for g, c in groups:
            if g & mask and g & ~mask:
                load += c
        low = min(best[mask ^ (1 << i)] for i in range(n) if mask >> i & 1)
        best[mask] = max(low, load)
    print(best[-1])


main()
