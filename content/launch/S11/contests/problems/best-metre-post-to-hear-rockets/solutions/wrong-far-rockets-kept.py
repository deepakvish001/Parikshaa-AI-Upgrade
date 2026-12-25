import sys


def best_post(n, R, x, y):
    # Return (most rockets heard, smallest post that hears that many).
    left, right = [], []
    for i in range(n):
        rest = abs(R * R - y[i] * y[i])
        if rest >= 0:
            w = math.isqrt(rest)
            left.append(x[i] - w)
            right.append(x[i] + w)
    left.sort()
    right.sort()
    best, post, gone = 0, 0, 0
    n = len(left)
    for k, start in enumerate(left):
        while right[gone] < start:
            gone += 1
        heard = k + 1 - gone  # viz: open
        if heard > best:
            best, post = heard, start
    return best, post


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, R = data[0], data[1]
    print(*best_post(n, R, data[2::2][:n], data[3::2][:n]))


import math
main()
