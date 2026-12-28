import sys
import numpy as np


def roller_change(x, least, price):
    n = len(x)
    s, q = np.cumsum(x), np.cumsum(x * x)
    calm, mean = q[-1] - s[-1] ** 2 / n, s[-1] / n
    front = np.arange(least, n - least + 1)
    if len(front) == 0:
        return 0, mean, mean
    a, aq = s[front - 1], q[front - 1]
    b, bq = s[-1] - a, q[-1] - aq
    cost = aq - a * a / front + bq - b * b / (n - front) + price
    low = cost.min()
    if not low < calm - 1e-6:
        return 0, mean, mean
    even = (aq - a * a / front) / front + (bq - b * b / (n - front)) / (n - front)
    i = int(np.argmax(even <= even.min() + 1e-6))
    k = int(front[i])
    return k + 1, a[i] / k, b[i] / (n - k)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, least, price = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        x = np.array(data[at:at + n], dtype=np.float64)
        at += n
        print("%d %.6f %.6f" % tuple(roller_change(x, least, price)))


main()
