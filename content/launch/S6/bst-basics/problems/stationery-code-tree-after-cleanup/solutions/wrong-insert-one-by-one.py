import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    lo, hi = int(data[-2]), int(data[-1])
    order, todo = [], [1]
    while todo:
        u = todo.pop()
        if lo <= val[u] <= hi:
            order.append(val[u])
        for c in (right[u], left[u]):
            if c:
                todo.append(c)
    if not order:
        print(0, -1, 0)
        return
    low_side, high_side = {}, {}
    levels = 1
    for v in order[1:]:
        at, depth = order[0], 1
        while True:
            side = low_side if v < at else high_side
            depth += 1
            if at not in side:
                side[at] = v
                break
            at = side[at]
        levels = max(levels, depth)
    print(len(order), order[0], levels)


main()
