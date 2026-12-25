import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, capacity = data[:3]
    h = data[3:3 + n]
    roads = [data[3 + n + 3 * i:6 + n + 3 * i] for i in range(m)]
    need = [None] * n
    need[n - 1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, length in roads:
            for a, b in ((u - 1, v - 1), (v - 1, u - 1)):
                if need[b] is None:
                    continue
                value = max(0, length + h[b] - h[a] + need[b])
                if value <= capacity and (need[a] is None or value < need[a]):
                    need[a] = value
                    changed = True
    print(*[-1 if x is None else x for x in need])


main()
