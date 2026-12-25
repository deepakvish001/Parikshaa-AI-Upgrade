import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    groups = {}
    for i in range(n):
        groups.setdefault(data[1 + i], []).append(data[1 + n + i])
    out = []
    for g in sorted(groups.values(), key=lambda g: g[0]):
        out.extend(g)
    print(*out)


main()
