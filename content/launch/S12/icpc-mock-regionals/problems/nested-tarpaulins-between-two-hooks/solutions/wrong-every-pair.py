import sys


def turn(ax, ay, bx, by, px, py):
    return (bx - ax) * (py - ay) - (by - ay) * (px - ax)


def main():
    data = sys.stdin.read().split()
    n, width = int(data[0]), int(data[1])
    pegs = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
    pegs.sort(key=lambda p: p[1])
    best = [1] * n
    for i in range(n):
        px, py = pegs[i]
        for j in range(i):
            qx, qy = pegs[j]
            if turn(0, 0, width, 0, qx, qy) > 0 and turn(width, 0, px, py, qx, qy) > 0 and turn(px, py, 0, 0, qx, qy) > 0:
                best[i] = max(best[i], best[j] + 1)
    print(max(best))


main()
