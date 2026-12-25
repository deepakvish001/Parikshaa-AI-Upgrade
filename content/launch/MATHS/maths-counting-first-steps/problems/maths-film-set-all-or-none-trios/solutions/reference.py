import sys


def same_trios(n, pairs):
    # pairs is a list of (a, b). Return the number of balanced trios.
    degree = [0] * (n + 1)
    for a, b in pairs:
        degree[a] += 1
        degree[b] += 1
    corners = 0
    for v in range(1, n + 1):
        corners += degree[v] * (n - 1 - degree[v])  # viz: add
    return n * (n - 1) * (n - 2) // 6 - corners // 2  # viz: done


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    pairs = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(m)]
    print(same_trios(n, pairs))


main()
