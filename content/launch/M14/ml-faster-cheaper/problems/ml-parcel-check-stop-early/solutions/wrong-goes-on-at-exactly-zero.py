import sys
import numpy as np


def settle_early(points, start, answers):
    low, high = points.min(axis=1), points.max(axis=1)
    order = np.argsort(low - high, kind="stable")
    rest_low = np.append(np.cumsum(low[order][::-1])[::-1], 0)
    rest_high = np.append(np.cumsum(high[order][::-1])[::-1], 0)
    gained = points[order[None, :], answers[:, order]]
    score = np.full((len(answers), len(order) + 1), start, dtype=np.int64)
    score[:, 1:] += np.cumsum(gained, axis=1)
    sure_one = score + rest_low > 0
    sure_one[:, -1] = score[:, -1] >= 0
    sure_zero = score + rest_high < 0
    used = np.argmax(sure_one | sure_zero, axis=1)
    decisions = sure_one[np.arange(len(answers)), used].astype(np.int64)
    return decisions, used


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, m, k, start = (int(v) for v in data[at:at + 4])
        at += 4
        points = data[at:at + m * k].reshape(m, k)
        at += m * k
        answers = data[at:at + n * m].reshape(n, m)
        at += n * m
        decisions, used = settle_early(points, start, answers)
        print(*[int(v) for v in decisions])
        print(*[int(v) for v in used])


main()
