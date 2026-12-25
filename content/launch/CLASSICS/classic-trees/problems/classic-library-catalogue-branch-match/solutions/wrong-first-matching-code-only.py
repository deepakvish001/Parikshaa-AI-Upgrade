import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, m = d[0], d[1]
    a = [None] + [d[2 + 3 * i: 5 + 3 * i] for i in range(n)]
    base = 2 + 3 * n
    b = [None] + [d[base + 3 * i: base + 3 + 3 * i] for i in range(m)]
    for start in range(1, n + 1):
        pairs = [(start, 1)]
        same = True
        while pairs and same:
            x, y = pairs.pop()
            if x == 0 and y == 0:
                continue
            if x == 0 or y == 0 or a[x][0] != b[y][0]:
                same = False
            else:
                pairs.append((a[x][1], b[y][1]))
                pairs.append((a[x][2], b[y][2]))
        if same:
            print(1)
            return
        if a[start][0] == b[1][0]:
            break
    print(0)


main()
