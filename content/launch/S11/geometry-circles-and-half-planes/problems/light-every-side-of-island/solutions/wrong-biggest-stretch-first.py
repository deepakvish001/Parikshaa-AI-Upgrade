import sys


def fewest_lamps(island, boats):
    # island: corners (x, y) counter-clockwise; boats: points (x, y). Return the count, or -1.
    n = len(island)
    X = [p[0] for p in island]
    Y = [p[1] for p in island]
    a, b, c = 0, n // 3, 2 * n // 3
    gx, gy = X[a] + X[b] + X[c], Y[a] + Y[b] + Y[c]
    WX = [3 * x - gx for x in X]
    WY = [3 * y - gy for y in Y]
    wx0, wy0 = WX[0], WY[0]
    HALF = [0 if wx0 * y - wy0 * x > 0 or (wx0 * y == wy0 * x and wx0 * x + wy0 * y > 0) else 1 for x, y in zip(WX, WY)]

    EX = [X[(k + 1) % n] - X[k] for k in range(n)]
    EY = [Y[(k + 1) % n] - Y[k] for k in range(n)]
    C = [ex * y - ey * x for ex, ey, x, y in zip(EX, EY, X, Y)]
    EX, EY, C = EX * 2, EY * 2, C * 2
    # the point (px, py) is on the sea side of side k when EX[k] * py - EY[k] * px < C[k]

    def lit_side(px, py):
        x0, y0 = X[0], Y[0]
        if EX[0] * py - EY[0] * px < C[0]:
            return 0
        if EX[n - 1] * py - EY[n - 1] * px < C[n - 1]:
            return n - 1
        lo, hi = 1, n - 2
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (X[mid] - x0) * (py - y0) - (Y[mid] - y0) * (px - x0) >= 0:
                lo = mid
            else:
                hi = mid - 1
        return lo if EX[lo] * py - EY[lo] * px < C[lo] else -1

    def dark_side(px, py):
        dx, dy = gx - 3 * px, gy - 3 * py
        cr = wx0 * dy - wy0 * dx
        hd = 0 if cr > 0 or (cr == 0 and wx0 * dx + wy0 * dy > 0) else 1
        lo, hi = 0, n - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if HALF[mid] < hd or (HALF[mid] == hd and WX[mid] * dy - WY[mid] * dx >= 0):
                lo = mid
            else:
                hi = mid - 1
        return lo

    reach = [0] * (2 * n + 1)
    for px, py in boats:
        s = lit_side(px, py)
        if s < 0:
            continue
        h = dark_side(px, py)
        lo, hi = 1, (s - h) % n
        while lo < hi:
            mid = (lo + hi) // 2
            if EX[h + mid] * py - EY[h + mid] * px < C[h + mid]:
                hi = mid
            else:
                lo = mid + 1
        first = (h + lo) % n
        lo, hi = 0, (h - s) % n - 1
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if EX[s + mid] * py - EY[s + mid] * px < C[s + mid]:
                lo = mid
            else:
                hi = mid - 1
        size = (s + lo - first) % n + 1
        reach[first] = max(reach[first], first + size)  # viz: boat
        reach[first + n] = max(reach[first + n], min(first + n + size, 2 * n))
        if first + size > n:
            reach[0] = max(reach[0], first + size - n)
    far = 0
    for i in range(2 * n + 1):
        far = max(far, i, reach[i])
        reach[i] = min(far, 2 * n)
    jump = [reach]
    for _ in range(n.bit_length()):
        last = jump[-1]
        jump.append([last[v] for v in last])
    best = -1
    widest = max(range(n), key=lambda i: reach[i] - i)
    for start in [widest]:
        cur, used, goal = start, 0, start + n
        for level in range(len(jump) - 1, -1, -1):
            nxt = jump[level][cur]
            if nxt < goal:
                cur, used = nxt, used + (1 << level)
        if reach[cur] >= goal and (best < 0 or used + 1 < best):
            best = used + 1  # viz: better
        total = best  # viz: start
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pts = list(zip(data[2::2], data[3::2]))
    print(fewest_lamps(pts[:n], pts[n:n + m]))


main()
