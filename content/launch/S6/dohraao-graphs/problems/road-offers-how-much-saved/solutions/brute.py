import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    quotes = [data[3 + 3 * i:6 + 3 * i] for i in range(m)]
    at = 3 + 3 * m

    def cheapest(roads):
        parent = list(range(n + 1))

        def find(x):
            while parent[x] != x:
                parent[x] = parent[parent[x]]
                x = parent[x]
            return x

        total = 0
        for u, v, c in sorted(roads, key=lambda r: r[2]):
            a, b = find(u), find(v)
            if a != b:
                parent[a] = b
                total += c
        return total

    old = cheapest(quotes)
    for i in range(q):
        offer = data[at + 3 * i:at + 3 * i + 3]
        print(old - cheapest(quotes + [offer]))


main()
