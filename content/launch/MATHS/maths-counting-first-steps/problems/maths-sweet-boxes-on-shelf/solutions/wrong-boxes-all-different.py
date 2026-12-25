import sys


def count_shelves(counts):
    # counts[0] is flavour 1. Return the number of shelves modulo 1000000007.
    mod = 1000000007
    if counts[0] == 0:
        return 0
    left = list(counts)
    left[0] -= 1
    size = sum(left)
    table = [[1]]
    for i in range(1, size + 1):
        above = table[-1]
        table.append([1] + [(above[j - 1] + above[j]) % mod for j in range(1, i)] + [1])
    ways = 1
    total = 0
    for c in left:
        total += c
        for t in range(total - c + 1, total + 1):
            ways = ways * t % mod
    return ways


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(count_shelves(data[1:]))


main()
