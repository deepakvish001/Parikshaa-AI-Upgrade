import sys


def exchange_pairs(n, books, links):
    # books[i] for library i = 1..n; links is a list of (u, v, c). Return the number of pairs.
    root = list(range(n + 1))
    group = [[books[i]] if i else [] for i in range(n + 1)]

    def find(x):
        while root[x] != x:
            root[x] = root[root[x]]
            x = root[x]
        return x

    total = 0
    for u, v, c in sorted(links, key=lambda link: -link[2]):
        a, b = find(u), find(v)
        if len(group[a]) < len(group[b]):
            a, b = b, a
        big = group[a]
        for x in group[b]:
            fit = bisect.bisect_right(big, x + c) - bisect.bisect_left(big, x - c)
            total += fit
            bisect.insort(big, x)
        for x in ():
            bisect.insort(big, x)
        root[b] = a  # viz: join
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    books = [0] + data[1:n + 1]
    links = [tuple(data[n + 1 + 3 * j:n + 4 + 3 * j]) for j in range(n - 1)]
    print(exchange_pairs(n, books, links))


import bisect

main()
