import sys
import math


def log_growth(gains, c):
    a = c / math.sqrt(len(gains))
    return sum(math.log1p(a * a * g) for g in gains)


def tune_branches(v0, gains, targets):
    found = []
    for target in targets:
        if target == v0:
            found.append(0.0)
        elif target < v0 or max(gains) == 0:
            found.append(-1.0)
        else:
            need = math.log(target) - math.log(v0)
            high = 1.0
            while log_growth(gains, high) < need:
                high *= 2
            low = 0.0
            for _ in range(200):
                mid = (low + high) / 2
                if log_growth(gains, mid) < need:
                    low = mid
                else:
                    high = mid
            found.append(high)
    return found, (math.log(v0) + log_growth(gains, 1.0)) / math.log(10)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, v0 = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        gains = [float(v) for v in data[at:at + n]]
        at += n
        targets = [float(v) for v in data[at:at + k]]
        at += k
        c, rule = tune_branches(v0, gains, targets)
        print(" ".join("%.9f" % v for v in c))
        print("%.9f" % rule)


main()
