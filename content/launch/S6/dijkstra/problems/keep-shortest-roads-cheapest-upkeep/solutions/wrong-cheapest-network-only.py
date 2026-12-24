import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    group = list(range(n + 1))

    def root(x):
        while group[x] != x:
            group[x] = group[group[x]]
            x = group[x]
        return x

    total = 0
    for u, v, w, c in sorted(roads, key=lambda r: r[3]):
        a, b = root(u), root(v)
        if a != b:
            group[a] = b
            total += c
    print(total)


main()
