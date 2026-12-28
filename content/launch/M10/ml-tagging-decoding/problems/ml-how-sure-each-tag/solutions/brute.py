import sys
import itertools
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, K = int(data[at]), int(data[at + 1])
        at += 2
        nums = [float(x) for x in data[at:at + K * (2 + K + T)]]
        at += K * (2 + K + T)
        rows = [nums[i:i + K] for i in range(0, len(nums), K)]
        start, stop, trans, emit = rows[0], rows[1], rows[2:2 + K], rows[2 + K:]
        roads, scores = [], []
        for y in itertools.product(range(K), repeat=T):
            s = start[y[0]] + stop[y[-1]]
            for i in range(T):
                s += emit[i][y[i]]
                if i:
                    s += trans[y[i - 1]][y[i]]
            roads.append(y)
            scores.append(s)
        top = max(scores)
        weights = [math.exp(s - top) for s in scores]
        total = math.fsum(weights)
        chance = [[0.0] * K for _ in range(T)]
        for y, w in zip(roads, weights):
            for i in range(T):
                chance[i][y[i]] += w / total
        print("%.6f" % (top + math.log(total)))
        for row in chance:
            print(" ".join("%.6f" % v for v in row))


main()
