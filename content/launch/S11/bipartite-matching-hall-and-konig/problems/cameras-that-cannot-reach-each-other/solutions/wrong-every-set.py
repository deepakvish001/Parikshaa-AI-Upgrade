import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    reach = [[False] * n for _ in range(n)]
    for i in range(m):
        reach[d[2 + 2 * i] - 1][d[3 + 2 * i] - 1] = True
    for k in range(n):
        for i in range(n):
            for j in range(n):
                if reach[i][k] and reach[k][j]:
                    reach[i][j] = True
    best = []
    for mask in range(1 << n):
        rooms = [i for i in range(n) if mask >> i & 1]
        if len(rooms) > len(best) and not any(a != b and reach[a][b] for a in rooms for b in rooms):
            best = rooms
    print(len(best))
    print(*[i + 1 for i in best])


main()
