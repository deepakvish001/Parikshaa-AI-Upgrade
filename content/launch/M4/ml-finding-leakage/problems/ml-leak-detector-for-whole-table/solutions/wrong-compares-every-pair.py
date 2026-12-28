import sys
import numpy as np


def leak_report(train, y, test, bar):
    def strength(numbers, group):
        ones = [v for v, g in zip(numbers, group) if g == 1]
        zeros = [v for v, g in zip(numbers, group) if g == 0]
        if not ones or not zeros:
            return 0.5
        won = 0.0
        for a in ones:
            for b in zeros:
                if a > b:
                    won += 1
                elif a == b:
                    won += 0.5
        p = won / (len(ones) * len(zeros))
        return max(p, 1 - p)

    label = y.tolist()
    values, gaps, codes = [], [], []
    for column in train.T.tolist():
        there = [(v, g) for v, g in zip(column, label) if v == v]
        numbers = [v for v, _ in there]
        a = strength(numbers, [g for _, g in there])
        b = strength([int(v != v) for v in column], label)
        whole = len(numbers) == len(column) and all(v == int(v) for v in numbers)
        code = 0
        if a >= bar - 1e-9:
            code = 1
        elif b >= bar - 1e-9:
            code = 2
        elif whole and len(set(numbers)) == len(numbers):
            code = 3
        values.append(a)
        gaps.append(b)
        codes.append(code)

    def name(row):
        return tuple("empty" if v != v else v for v in row)

    old = {name(row) for row in train.tolist()}
    shared = sum(name(row) in old for row in test.tolist())
    return values, gaps, codes, shared


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, u, d, bar = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        train = np.array(data[at:at + n * d], dtype=np.float64).reshape(n, d)
        at += n * d
        y = np.array(data[at:at + n], dtype=np.int64)
        at += n
        test = np.array(data[at:at + u * d], dtype=np.float64).reshape(u, d)
        at += u * d
        value, gap, code, shared = leak_report(train, y, test, bar)
        print(int(shared))
        for j in range(d):
            print("%.6f %.6f %d" % (value[j], gap[j], code[j]))


main()
