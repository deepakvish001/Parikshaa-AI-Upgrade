import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    moves = []
    for i in range(m):
        a, b = data[2 + 2 * i], data[3 + 2 * i]
        moves.append((a, b, 0))
        moves.append((b, a, 1))
    d = [10**9] * (n + 1)
    d[1] = 0
    changed = True
    while changed:
        changed = False
        for u, v, w in moves:
            if d[u] + w < d[v]:
                d[v] = d[u] + w
                changed = True
    print(d[n] if d[n] < 10**9 else -1)


main()
