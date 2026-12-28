import sys
import numpy as np


def old_days_mix(notes, sales, prices):
    n = len(notes)
    like = notes @ notes.T
    day = np.arange(n)
    back = day[:, None] - day[None, :]
    answer = np.zeros((len(prices), n, sales.shape[1]))
    for k, price in enumerate(prices):
        points = np.where(back > 0, like - price * day[None, :], -np.inf)[1:]
        if n == 1:
            continue
        points -= points.max(axis=1, keepdims=True)
        weight = np.exp(points)
        weight /= weight.sum(axis=1, keepdims=True)
        answer[k, 1:] = weight @ sales
    return answer


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, c, h = (int(v) for v in data[at:at + 4])
        at += 4
        rest = np.array(data[at:at + h + n * d + n * c], dtype=np.float64)
        at += len(rest)
        prices = rest[:h]
        notes = rest[h:h + n * d].reshape(n, d)
        sales = rest[h + n * d:].reshape(n, c)
        for days in old_days_mix(notes, sales, prices):
            for mix in days:
                print(" ".join("%.6f" % v for v in mix))


main()
