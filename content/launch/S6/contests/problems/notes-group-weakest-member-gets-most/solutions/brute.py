import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pairs = [(data[2 + 3 * i] - 1, data[3 + 3 * i] - 1, data[4 + 3 * i]) for i in range(m)]
    best, size = -1, 0
    for mask in range(1, 1 << n):
        support = [0] * n
        for a, b, w in pairs:
            if mask >> a & 1 and mask >> b & 1:
                support[a] += w
                support[b] += w
        weakest = min(support[i] for i in range(n) if mask >> i & 1)
        members = bin(mask).count("1")
        if (weakest, members) > (best, size):
            best, size = weakest, members
    print(best, size)


main()
