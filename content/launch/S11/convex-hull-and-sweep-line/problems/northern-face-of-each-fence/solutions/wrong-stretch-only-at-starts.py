import sys


def seen_lengths(x1, y1, x2, y2):
    # Return the seen length of every fence.
    n = len(x1)
    events = []
    for i in range(n):
        events.append((x1[i], 1, i))
        events.append((x2[i], 0, i))
    events.sort()
    seen = [0] * n
    order = []
    last = 0
    for x, starts, i in events:
        if order and (starts or len(order) == 1):
            seen[order[-1]] += x - last  # viz: stretch
            last = x
        if not order:
            last = x
        px, py = (x1[i], y1[i]) if starts else (x2[i], y2[i])
        lo, hi = 0, len(order)
        while lo < hi:
            mid = (lo + hi) // 2
            j = order[mid]
            if (x2[j] - x1[j]) * (py - y1[j]) - (y2[j] - y1[j]) * (px - x1[j]) > 0:
                lo = mid + 1
            else:
                hi = mid
        if starts:
            order.insert(lo, i)
        else:
            order.pop(lo)
    return seen


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    print(*seen_lengths(data[1::4], data[2::4], data[3::4], data[4::4]))


main()
