import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, vx, vy = data[:4]
    pts = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(n)]
    edges = [(pts[i][0], pts[i][1], pts[(i + 1) % n][0] - pts[i][0], pts[(i + 1) % n][1] - pts[i][1]) for i in range(n)]
    out = []
    for j in range(q):
        px, py = data[4 + 2 * n + 2 * j], data[5 + 2 * n + 2 * j]
        first, last = 0, 10 ** 9
        for ax, ay, ex, ey in edges:
            now = ex * (py - ay) - ey * (px - ax)
            rate = ex * vy - ey * vx
            if rate > 0:
                last = min(last, now // rate)
            elif rate < 0:
                first = max(first, -(now // -rate))
            elif now < 0:
                last = -1
        out.append(first if first <= last else -1)
    print(*out, sep="\n")


main()
