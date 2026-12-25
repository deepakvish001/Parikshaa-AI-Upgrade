import sys


def grown_areas(xs, ys, px, py):
    # Return twice the area of the estate for each new place.
    n = len(xs)
    vx = [x - xs[0] for x in xs]
    vy = [y - ys[0] for y in ys]
    pref = [0] * (n + 1)
    for j in range(n):
        k = (j + 1) % n
        pref[j + 1] = pref[j] + vx[j] * vy[k] - vy[j] * vx[k]
    total = pref[n]

    def wedge(x, y):
        lo, hi = 1, n - 1
        while hi - lo > 1:
            mid = (lo + hi) // 2
            if vx[mid] * y - vy[mid] * x >= 0:
                lo = mid
            else:
                hi = mid
        return lo

    result = []
    for qx, qy in zip(px, py):
        x, y = qx - xs[0], qy - ys[0]

        def seen(j):
            j %= n
            k = (j + 1) % n
            return (vx[k] - vx[j]) * (y - vy[j]) - (vy[k] - vy[j]) * (x - vx[j]) < 0

        extra = 0
        for j in range(n):
            k = (j + 1) % n
            turn = (vx[k] - vx[j]) * (y - vy[j]) - (vy[k] - vy[j]) * (x - vx[j])
            if turn < 0:
                extra -= turn
        result.append(total + extra)
        continue
        first = vx[1] * y - vy[1] * x < 0
        last = vx[n - 1] * y - vy[n - 1] * x > 0
        if first and last:
            a, b = 0, wedge(-x, -y)
        elif first:
            a, b = 0, n - 1
        elif last:
            a, b = n - 1, 0
        else:
            a, b = wedge(x, y), 0
            if not seen(a):
                result.append(total)
                continue
        lo, hi = 1, (b - a) % n
        while lo < hi:
            mid = (lo + hi) // 2
            if seen(a + mid):
                lo = mid + 1
            else:
                hi = mid
        end = (a + lo) % n
        lo, hi = 1, (a - b) % n
        while lo < hi:
            mid = (lo + hi) // 2
            if seen(a - mid):
                lo = mid + 1
            else:
                hi = mid
        start = (a - lo + 1) % n
        chain = pref[end] - pref[start] + (total if end < start else 0)
        cross = x * (vy[start] - vy[end]) - y * (vx[start] - vx[end])
        result.append(total - chain - cross)  # viz: place
    return result


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    nums = [int(v) for v in data[2:]]
    xs, ys = nums[0:2 * n:2], nums[1:2 * n:2]
    px, py = nums[2 * n::2], nums[2 * n + 1::2]
    for value in grown_areas(xs, ys, px, py):
        print(value)


main()
