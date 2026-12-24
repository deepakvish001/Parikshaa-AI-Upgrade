import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    parent = list(range(n + 1))
    count = n

    def root(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    for i in range(q):
        t, a, b = (int(z) for z in data[2 + 3 * i:5 + 3 * i])
        laid = 0
        for u, v in ([(g, g + 1) for g in range(a, b)] if t == 1 else [(a, b)]):
            if root(u) != root(v):
                parent[root(u)] = root(v)
                count -= 1
                laid += t == 1
        print(laid, count)


main()
