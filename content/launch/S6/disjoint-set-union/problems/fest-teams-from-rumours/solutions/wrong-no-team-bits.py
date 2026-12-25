import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, q = data[0], data[1]
    parent = list(range(n + 1))
    kind = [0] * (n + 1)
    groups = n

    def root(x):
        while parent[x] != x:
            x = parent[x]
        return x

    for i in range(q):
        t, a, b = data[2 + 3 * i:5 + 3 * i]
        ra, rb = root(a), root(b)
        if t == 3:
            print("unknown" if ra != rb else "different" if kind[ra] else "same")
        elif ra != rb:
            parent[rb] = ra
            kind[ra] = t - 1
            groups -= 1
    print(0, pow(2, groups, 1000000007))


main()
