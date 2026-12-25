import sys


def check_wiring(n, links):
    # links is a list of (u, v). Return "TREE", "LOOP", "APART" or "BOTH".
    parent = list(range(n + 1))

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    groups, loop = n, False
    for u, v in links:
        a, b = find(u), find(v)
        if a == b:
            loop = True
        else:
            parent[a] = b  # viz: join
            groups -= 1
    if loop:
        return "BOTH" if groups > 1 else "LOOP"
    return "APART" if groups > 1 else "TREE"


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    links = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(m)]
    print(check_wiring(n, links))


main()
