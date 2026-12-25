import sys


def mergeable_pairs(n, k, units, supplier):
    by_rest = {}
    by_both = {}
    total = 0
    for i in range(n):
        rest = units[i] % k
        need = (k - rest) % k
        total += by_rest.get(need, 0) - by_both.get((need, supplier[i]), 0)  # viz: count
        by_rest[rest] = by_rest.get(rest, 0) + 1
        by_both[(rest, supplier[i])] = by_both.get((rest, supplier[i]), 0) + 1
    return total


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    units = [int(x) for x in data[2:2 + n]]
    supplier = [int(x) for x in data[2 + n:2 + 2 * n]]
    print(mergeable_pairs(n, k, units, supplier))


main()
