import sys


def count_garlands(a, b):
    mod = 1000000007
    m = len(b)
    size = list(range(m + 1))
    ways = [1] * (m + 1)
    for i in range(1, len(a) + 1):
        x = a[i - 1]
        diag_size, diag_ways = size[0], ways[0]
        size[0] = i
        for j in range(1, m + 1):
            up_size, up_ways = size[j], ways[j]
            if x == b[j - 1]:
                w = diag_ways
                if up_size == diag_size + 1:
                    w += up_ways
                if size[j - 1] == diag_size + 1:
                    w += ways[j - 1]
                size[j], ways[j] = diag_size + 1, w % mod
            elif up_size < size[j - 1]:
                size[j] = up_size + 1
            elif size[j - 1] < up_size:
                size[j], ways[j] = size[j - 1] + 1, ways[j - 1]
            else:
                size[j], ways[j] = up_size + 1, (up_ways + ways[j - 1]) % mod
            diag_size, diag_ways = up_size, up_ways
        total = ways[m]  # viz: row
    return size[m], ways[m]


def main():
    a, b = sys.stdin.read().split()
    print(*count_garlands(a, b))


main()
