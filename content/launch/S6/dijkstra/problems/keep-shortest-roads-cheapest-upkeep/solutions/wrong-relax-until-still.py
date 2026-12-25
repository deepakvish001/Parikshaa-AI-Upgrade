import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    roads = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    far = [10**18] * (n + 1)
    far[1] = 0
    changed = True
    while changed:
        changed = False
        for a, b, w, c in roads:
            for u, v in ((a, b), (b, a)):
                if far[u] + w < far[v]:
                    far[v] = far[u] + w
                    changed = True
    keep = {}
    for a, b, w, c in roads:
        for u, v in ((a, b), (b, a)):
            if far[u] + w == far[v]:
                keep[v] = min(c, keep.get(v, c))
    total = sum(keep[v] for v in range(2, n + 1))
    print(total)


main()
