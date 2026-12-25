import sys


def cable_hits(corners, runs):
    # corners: list of (x, y) counter-clockwise. runs: list of (x1, y1, x2, y2). Return a list of 1 or 0.
    n = len(corners)

    def half(x, y):
        return 0 if y > 0 or (y == 0 and x > 0) else 1

    edges = [(corners[(i + 1) % n][0] - corners[i][0], corners[(i + 1) % n][1] - corners[i][1]) for i in range(n)]
    base = 0
    for i in range(1, n):
        ex, ey = edges[i]
        bx, by = edges[base]
        if (half(ex, ey), 0) < (half(bx, by), 0) or (half(ex, ey) == half(bx, by) and ex * by - ey * bx > 0):
            base = i
    order = [edges[(base + i) % n] for i in range(n)]

    def extreme(nx, ny):
        tx, ty = -ny, nx
        th = half(tx, ty)
        lo, hi = 0, n
        while lo < hi:
            mid = (lo + hi) // 2
            ex, ey = order[mid]
            eh = half(ex, ey)
            if eh < th or (eh == th and ex * ty - ey * tx > 0):
                lo = mid + 1
            else:
                hi = mid
        return (base + lo) % n

    answers = []
    for px, py, qx, qy in runs:
        dx, dy = qx - px, qy - py
        top = extreme(-dy, dx)
        bottom = extreme(dy, -dx)

        def side(i):
            x, y = corners[i % n]
            return dx * (y - py) - dy * (x - px)

        hit = 1
        if side(top) < 0 or side(bottom) > 0:
            hit = 0  # viz: apart
        else:
            for start, stop, sign in ((bottom, top, 1), (top, bottom, -1)):
                lo, hi = 0, (stop - start) % n
                while lo < hi:
                    mid = (lo + hi) // 2
                    if sign * side(start + mid) < 0:
                        lo = mid + 1
                    else:
                        hi = mid
                k = start + lo
                for j in range(k - 2, k + 2):
                    ax, ay = corners[j % n]
                    bx, by = corners[(j + 1) % n]
                    ex, ey = bx - ax, by - ay
                    if ex * (py - ay) - ey * (px - ax) <= 0 and ex * (qy - ay) - ey * (qx - ax) <= 0:
                        hit = 0
        answers.append(hit)  # viz: done
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    corners = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    runs = [tuple(data[at + 4 * i:at + 4 * i + 4]) for i in range(q)]
    for hit in cable_hits(corners, runs):
        print("YES" if hit else "NO")


main()
