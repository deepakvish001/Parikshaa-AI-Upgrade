import sys
from functools import cmp_to_key
from math import atan2, pi


def half(x, y):
    return 0 if y > 0 or (y == 0 and x > 0) else 1


def compare(a, b):
    ha, hb = half(a[0], a[1]), half(b[0], b[1])
    if ha != hb:
        return ha - hb
    c = a[0] * b[1] - a[1] * b[0]
    return (c < 0) - (c > 0)


def best_flower(k, x, y):
    # Plant i + 1 is at (x[i], y[i]). Return the number of the best first plant.
    n = len(x)
    order = sorted(range(n), key=cmp_to_key(lambda i, j: compare((x[i], y[i]), (x[j], y[j])) or i - j))
    best = None
    answer = 0
    for p in range(n):
        i = order[p]
        h = order[p - 1]
        if p > 0 and compare((x[h], y[h]), (x[i], y[i])) == 0:
            continue
        j = order[(p + k - 1) % n]
        angle = (atan2(y[j], x[j]) - atan2(y[i], x[i])) % (2 * pi)
        order_of = -1 if best is None else (angle > best) - (angle < best)
        if order_of < 0 or (order_of == 0 and i + 1 < answer):
            best = angle
            answer = i + 1
        width = (p, answer)  # viz: window
    return answer


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    end = 2 + 2 * n
    print(best_flower(k, data[2:end:2], data[3:end:2]))


main()
