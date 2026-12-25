import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    pts = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    total = 0
    for i in range(n):
        g, rest = abs(pts[(i + 1) % n][0] - pts[i][0]), abs(pts[(i + 1) % n][1] - pts[i][1])
        while rest:
            g, rest = rest, g % rest
        total += g
    print((total + 1) // 2)


main()
