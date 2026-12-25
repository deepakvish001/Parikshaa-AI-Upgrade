import sys


def lamp_rings(n, q, cx, cy, x, y, r, radius):
    # Return a list of q pairs (inside, partly).
    full, near = [], []
    for i in range(n):
        square = (x[i] - cx) ** 2 + (y[i] - cy) ** 2
        up = isqrt(square)
        if up * up < square:
            up += 1
        full.append(up + r[i])  # viz: lamp
        near.append(abs(up - r[i]))
    full.sort()
    near.sort()
    answer = []
    for R in radius:
        inside = bisect_right(full, R)
        answer.append((inside, bisect_right(near, R) - inside))
    return answer


def main():
    data = sys.stdin.read().split()
    n, q, cx, cy = (int(v) for v in data[:4])
    x = [int(v) for v in data[4:4 + 3 * n:3]]
    y = [int(v) for v in data[5:4 + 3 * n:3]]
    r = [int(v) for v in data[6:4 + 3 * n:3]]
    radius = [int(v) for v in data[4 + 3 * n:]]
    for inside, partly in lamp_rings(n, q, cx, cy, x, y, r, radius):
        print(inside, partly)


from math import isqrt
from bisect import bisect_right
main()
