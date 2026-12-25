import sys


def half(dx, dy):
    return 0 if dy > 0 or (dy == 0 and dx > 0) else 1


def count_sides(x, y, ax, ay, bx, by):
    # Return [left1, right1, left2, right2, ...].
    n = len(x)
    start = min(range(n), key=lambda i: (y[i], x[i]))
    x, y = x[start:] + x[:start], y[start:] + y[:start]
    edges = []
    for i in range(n):
        ex, ey = x[(i + 1) % n] - x[i], y[(i + 1) % n] - y[i]
        edges.append((half(ex, ey), ex, ey))

    def first_from(dx, dy):
        # first side whose direction is not before (dx, dy)
        h = half(dx, dy)
        low, high = 0, n
        while low < high:
            mid = (low + high) // 2
            eh, ex, ey = edges[mid]
            if eh < h or (eh == h and ex * dy - ey * dx > 0):
                low = mid + 1
            else:
                high = mid
        return low % n

    def first_true(low, high, test):
        while low < high:
            mid = (low + high) // 2
            if test(mid):
                high = mid
            else:
                low = mid + 1
        return low

    ans = []
    for j in range(len(ax)):
        dx, dy = bx[j] - ax[j], by[j] - ay[j]
        base = dx * ay[j] - dy * ax[j]
        lowest = first_from(dx, dy)
        highest = first_from(-dx, -dy)
        rise = (highest - lowest) % n

        def up(t):
            i = (lowest + t) % n
            return dx * y[i] - dy * x[i] - base

        def down(s):
            i = (highest + s) % n
            return dx * y[i] - dy * x[i] - base

        fall = n - rise
        left = rise + 1 - first_true(0, rise + 1, lambda t: up(t) > 0)
        left += first_true(1, fall, lambda s: down(s) <= 0) - 1
        right = first_true(0, rise + 1, lambda t: up(t) >= 0)
        right += fall - first_true(1, fall, lambda s: down(s) < 0)
        beside = sum(0 <= dx * (x[i] - ax[j]) + dy * (y[i] - ay[j]) <= dx * dx + dy * dy for i in range(n))
        left = min(left, beside)
        ans.append(left)  # viz: path
        ans.append(right)
    return ans


def main():
    d = list(map(int, sys.stdin.read().split()))
    end = 2 + 2 * d[0]
    rest = d[end:]
    out = count_sides(d[2:end:2], d[3:end:2], rest[0::4], rest[1::4], rest[2::4], rest[3::4])
    print("\n".join(f"{out[i]} {out[i + 1]}" for i in range(0, len(out), 2)))


main()
