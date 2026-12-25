import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pts = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    tracks = []
    for i in range(n):
        for j in range(i + 1, n):
            tracks.append((max(abs(pts[i][0] - pts[j][0]), abs(pts[i][1] - pts[j][1])), i, j))
    tracks.sort()
    group = list(range(n))
    total = 0
    for c, i, j in tracks:
        a, b = group[i], group[j]
        if a != b:
            total += c
            group = [a if g == b else g for g in group]
    print(total)


main()
