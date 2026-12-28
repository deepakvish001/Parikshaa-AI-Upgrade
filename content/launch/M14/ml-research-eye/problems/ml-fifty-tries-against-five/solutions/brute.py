import sys
from itertools import combinations, product


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, again, top, b = (int(v) for v in data[at:at + 5])
        at += 5
        sides = [[round(float(v) * 100) for v in data[at:at + n]], [round(float(v) * 100) for v in data[at + n:at + n + m]]]
        at += n + m
        ahead = behind = 0
        for size in range(1, top + 1):
            mean = []
            for x in sides:
                draws = product(x, repeat=size) if again else combinations(x, size)
                best = [max(d) for d in draws]
                mean.append(sum(best) / len(best) / 100)
            gap = mean[0] - mean[1]
            if gap > 0.000001 and ahead == 0:
                ahead = size
            if gap < -0.000001 and behind == 0:
                behind = size
            if size == b:
                shown = mean
        print("%.6f %.6f %d %d" % (shown[0], shown[1], ahead, behind))


main()
