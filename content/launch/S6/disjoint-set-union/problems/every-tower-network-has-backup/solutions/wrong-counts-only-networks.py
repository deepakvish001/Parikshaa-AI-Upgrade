import sys


def main():
    data = iter(sys.stdin.read().split())
    n, g, m = int(next(data)), int(next(data)), int(next(data))
    for _ in range(g):
        next(data)
    parent = list(range(n + 1))
    groups = n
    if groups <= g:
        print(0)
        return
    for i in range(1, m + 1):
        a, b = int(next(data)), int(next(data))
        while parent[a] != a:
            a = parent[a]
        while parent[b] != b:
            b = parent[b]
        if a != b:
            parent[a] = b
            groups -= 1
        if groups <= g:
            print(i)
            return
    print(-1)


main()
