import sys


def three_pins(x, y, k):
    # Pin i has the place (x[i], y[i]), i from 0. Return three pin numbers from 1.
    n = len(x)
    a = min(range(n), key=lambda i: (y[i], x[i]))
    b = -1
    for i in range(n):
        if i == a:
            continue
        if b < 0 or (x[b] - x[a]) * (y[i] - y[a]) - (y[b] - y[a]) * (x[i] - x[a]) < 0:
            b = i
    b = min((i for i in range(n) if i != a), key=lambda i: (y[i], x[i]))
    order = []
    for i in range(n):
        if i != a and i != b:
            ax, ay, bx, by = x[a] - x[i], y[a] - y[i], x[b] - x[i], y[b] - y[i]
            # the cotangent of the angle a-i-b: a wider angle gives a smaller number
            order.append(((ax * bx + ay * by) / (abs(ax * by - ay * bx) or 1e-9), i))
    order.sort()
    return a + 1, b + 1, order[k][1] + 1


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[:2]
    print(*three_pins(data[2::2], data[3::2], k))


main()
