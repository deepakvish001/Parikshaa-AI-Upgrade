import sys


def main():
    data = sys.stdin.read().split()
    n, s, ks = int(data[0]), data[2], [int(x) for x in data[3:]]
    parent = list(range(n))

    def root(a):
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        return a

    for k in ks:
        for start in range(n - k + 1):
            for j in range(k // 2):
                a, b = root(start + j), root(start + k - 1 - j)
                if a != b:
                    parent[a] = b
    groups = {}
    for i in range(n):
        groups.setdefault(root(i), []).append(s[i])
    print(sum(len(g) - max(g.count(c) for c in set(g)) for g in groups.values()))


main()
