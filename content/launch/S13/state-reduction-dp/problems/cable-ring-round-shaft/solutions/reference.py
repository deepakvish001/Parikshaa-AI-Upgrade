import sys


def lap(start, low, high, bend, cost):
    # the best ring through height start of panel 0; in panel i it stays in low[i]..high[i]
    n = len(cost)
    exact, eased = [], []  # best cost up to a hole; the same when the cable may still slide along the panel
    a = b = start
    for i in range(n):
        row = cost[i]
        if i == 0:
            now = [row[start]]
        else:
            before, w, c, d = eased[-1], bend[i - 1], low[i], high[i]
            now = [before[0] + w * (a - x) + row[x] for x in range(c, min(a, d + 1))]
            s, e = max(a, c), min(b, d)
            if s <= e:
                now += map(int.__add__, before[s - a:e - a + 1], row[s:e + 1])
            now += [before[-1] + w * (x - b) + row[x] for x in range(max(b + 1, c), d + 1)]
            a, b = c, d
        exact.append(now)
        w, best, soft = bend[i], now[0], []
        for v in now:
            best += w
            if v < best:
                best = v
            soft.append(best)
        for k in range(len(soft) - 2, -1, -1):
            best += w
            if soft[k] < best:
                best = soft[k]
            else:
                soft[k] = best
        eased.append(soft)
    # close the ring, then walk back
    path, x, total = [start] * n, start, 0
    for i in range(n - 1, 0, -1):
        w, c = bend[i], low[i]
        y = min(max(x, c), high[i])
        soft, now = eased[i], exact[i]
        if i == n - 1:
            total = soft[y - c] + w * abs(x - y)
        while soft[y - c] != now[y - c]:
            if y > c and soft[y - c - 1] + w == soft[y - c]:
                y -= 1
            else:
                y += 1
        path[i] = x = y
    return total, path


def cheapest_ring(n, m, bend, cost):
    # bend[i] is the seam after panel i, cost[i][h] a hole, both from 0. Return the smallest total.
    price = [0] * m
    todo = [(0, m - 1, [0] * n, [m - 1] * n)]
    while todo:
        left, right, low, high = todo.pop()
        start = (left + right) // 2
        price[start], ring = lap(start, low, high, bend, cost)  # viz: lap
        if start < right:
            todo.append((start + 1, right, ring, high))
        if left < start:
            todo.append((left, start - 1, low, ring))
    return min(price)


def main():
    data = [int(x) for x in sys.stdin.buffer.read().split()]
    n, m = data[:2]
    cost = [data[2 + n + i * m:2 + n + (i + 1) * m] for i in range(n)]
    print(cheapest_ring(n, m, data[2:2 + n], cost))


main()
