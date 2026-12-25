import sys


def smallest_bed(corners, px, py):
    # corners: list of (x, y), counter-clockwise; (px, py) is the lamp post. Return the area.
    n = len(corners)
    vx = [x - px for x, y in corners]
    vy = [y - py for x, y in corners]
    cr = [vx[i] * vy[(i + 1) % n] - vy[i] * vx[(i + 1) % n] for i in range(n)]
    pre = [0] * (2 * n + 1)
    for i in range(2 * n):
        pre[i + 1] = pre[i] + cr[i % n]
    total = pre[n]
    j = 0
    while True:
        k = (j + 1) % n
        if vx[j] * -vy[0] - vy[j] * -vx[0] >= 0 and vx[k] * -vy[0] - vy[k] * -vx[0] < 0:
            break
        j += 1
    i = 0
    dx, dy = vx[0], vy[0]
    best = total
    while i < n:
        a = i
        b = j % n
        a1 = (a + 1) % n
        b1 = (b + 1) % n
        ex, ey = vx[a1] - vx[a], vy[a1] - vy[a]
        fx, fy = vx[b1] - vx[b], vy[b1] - vy[b]
        turn = vx[a1] * -vy[b1] - vy[a1] * -vx[b1]
        nx, ny = (vx[a1], vy[a1]) if turn >= 0 else (-vx[b1], -vy[b1])
        walls = [(dx, dy)]
        det = ex * fy - ey * fx
        if det != 0:
            mx = (-cr[a] * fx - cr[b] * ex) / det
            my = (-cr[a] * fy - cr[b] * ey) / det
            if dx * my - dy * mx > 0 and mx * ny - my * nx > 0:
                walls.append((mx, my))
        for wx, wy in walls[1:] if len(walls) > 1 or best < total else walls:
            t = cr[a] / (wx * ey - wy * ex)
            s = cr[b] / (wy * fx - wx * fy)
            first = t * (wx * vy[a1] - wy * vx[a1])
            last = -s * (vx[b] * wy - vy[b] * wx)
            area = first + (pre[j] - pre[i + 1]) + last
            best = min(best, area, total - area)  # viz: wall
        dx, dy = nx, ny
        if turn >= 0:
            i += 1
        if turn <= 0:
            j += 1
    return best / 2


def main():
    data = sys.stdin.read().split()
    n, px, py = int(data[0]), int(data[1]), int(data[2])
    corners = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    print("%.9f" % smallest_bed(corners, px, py))


main()
