import sys


def best_post(n, R, x, y):
    # Return (most rockets heard, smallest post that hears that many).
    left, right = [], []
    for i in range(n):
        rest = R * R - y[i] * y[i]
        if rest >= 0:
            w = math.isqrt(rest)
            left.append(x[i] - w)
            right.append(x[i] + w)
    left.sort()
    right.sort()
    best, post, gone = 0, 0, 0
    for k, start in enumerate(left):
        heard = 0
        for a, b in zip(left, right):
            if a <= start and start <= b:
                heard += 1  # viz: open
        if heard > best:
            best, post = heard, start
    return best, post


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, R = data[0], data[1]
    print(*best_post(n, R, data[2::2][:n], data[3::2][:n]))


import math
main()
