import sys


def best_folder(n, parent, size):
    # parent[v] for v = 2..n, size[v] for v = 1..n. Return (folder, difference).
    under = size[:]
    for v in range(n, 1, -1):
        under[parent[v]] += under[v]  # viz: add
    total = under[1]
    folder, difference = 2, abs(total - 2 * under[2])
    for v in range(3, n + 1):
        gap = abs(total - 2 * under[v])
        if gap < difference:
            folder, difference = v, gap
    return folder, difference


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    parent = [0, 0] + [int(x) for x in data[1:n]]
    size = [0] + [int(x) for x in data[n:]]
    print(*best_folder(n, parent, size))


main()
