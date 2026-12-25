import sys


def most_pearls(pearl):
    n = len(pearl)
    best = [None] * n
    best[0] = pearl[0]
    for i in range(1, n):
        before = [best[j] for j in (i - 2, i - 3) if j >= 0 and best[j] is not None]
        if before:
            best[i] = max(before) + max(pearl[i], 0)  # viz: land
    return best[n - 1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    total = most_pearls(data[1:])
    print("NO" if total is None else total)


main()
