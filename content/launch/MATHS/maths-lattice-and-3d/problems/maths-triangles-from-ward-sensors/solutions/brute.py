import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    pts = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(data[0])]
    n = len(pts)
    total = 0
    for i in range(n):
        ax, ay = pts[i]
        for j in range(i + 1, n):
            ux, uy = pts[j][0] - ax, pts[j][1] - ay
            for k in range(j + 1, n):
                if ux * (pts[k][1] - ay) != uy * (pts[k][0] - ax):
                    total += 1
    print(total)


main()
