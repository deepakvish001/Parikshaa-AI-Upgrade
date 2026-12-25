import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    r = [int(data[1 + 2 * i]) for i in range(n)]
    c = [int(data[2 + 2 * i]) for i in range(n)]
    parent = list(range(n))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(n):
        for j in range(i + 1, n):
            if r[i] == r[j] or c[i] == c[j]:
                parent[find(i)] = find(j)
    print(n - len({find(i) for i in range(n)}))


main()
