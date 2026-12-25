import sys


def best_harvest(beans, low, high):
    # beans[i][j] is the number of beans in row i, column j. Return the best total, or -1.
    m = len(beans[0])
    pairs = [(a, b) for a in range(m) for b in range(a + low, min(m, a + high + 1))]
    if not pairs:
        return -1
    size = m + 2
    best = [-10 ** 9] * (size * size)
    for a, b in pairs:
        best[(a + 1) * size + b + 1] = beans[0][a] + beans[0][b]
    for i in range(1, len(beans)):
        row = beans[i]
        new = [-10 ** 9] * (size * size)
        for a, b in pairs:
            at = (a + 1) * size + b + 1
            top = max(best[at - size - 1:at - size + 2])
            top = max(top, max(best[at - 1:at + 2]), max(best[at + size - 1:at + size + 2]))
            new[at] = top + row[a] + row[b]  # viz: pair
        high_now = max(new)
        best = [v if v == high_now else -10 ** 9 for v in new]
    return max(best[(a + 1) * size + b + 1] for a, b in pairs)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, low, high = data[0:4]
    beans = [data[4 + i * m: 4 + (i + 1) * m] for i in range(n)]
    print(best_harvest(beans, low, high))


main()
