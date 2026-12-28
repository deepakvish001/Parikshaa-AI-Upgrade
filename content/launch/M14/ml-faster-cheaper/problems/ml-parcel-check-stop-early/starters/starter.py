import sys
import numpy as np


def settle_early(points, start, answers):
    return np.zeros(len(answers), dtype=np.int64), np.zeros(len(answers), dtype=np.int64)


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
