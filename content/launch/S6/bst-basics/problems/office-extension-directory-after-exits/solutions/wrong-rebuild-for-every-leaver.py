import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    q = int(data[3 * n + 1])
    order, todo = [], [1]
    while todo:
        u = todo.pop()
        order.append(val[u])
        for c in (right[u], left[u]):
            if c:
                todo.append(c)
    for token in data[3 * n + 2:3 * n + 2 + q]:
        x = int(token)
        if x not in order:
            continue
        low_side, high_side = {}, {}
        for v in order[1:]:
            at = order[0]
            while True:
                side = low_side if v < at else high_side
                if at not in side:
                    side[at] = v
                    break
                at = side[at]
        if x in low_side and x in high_side:
            below = max(v for v in order if v < x)
            above = min(v for v in order if v > x)
            pick = below if x - below <= above - x else above
            order.remove(pick)
            order[order.index(x)] = pick
        else:
            order.remove(x)
    print(*(order or [-1]))


main()
