import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, vx, vy = data[:4]
    pts = [(data[4 + 2 * i], data[5 + 2 * i]) for i in range(n)]
    out = []
    for j in range(q):
        px, py = data[4 + 2 * n + 2 * j], data[5 + 2 * n + 2 * j]
        answer = -1
        for t in range(120):
            x, y = px - t * vx, py - t * vy
            inside = True
            for i in range(n):
                ax, ay = pts[i]
                bx, by = pts[(i + 1) % n]
                if (bx - ax) * (y - ay) - (by - ay) * (x - ax) < 0:
                    inside = False
                    break
            if inside:
                answer = t
                break
        out.append(answer)
    print(*out, sep="\n")


main()
