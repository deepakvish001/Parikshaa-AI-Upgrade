import sys


def share_day(v, b):
    low, high = min(v) - b - 1.0, max(v)
    for _ in range(200):
        mid = (low + high) / 2
        if sum(x - mid for x in v if x > mid) > b:
            low = mid
        else:
            high = mid
    return [x - high if x > high else 0.0 for x in v]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, d = int(data[at]), int(data[at + 1])
        at += 2
        budget = [float(x) for x in data[at:at + m]]
        at += m
        for i in range(m):
            row = share_day([float(x) for x in data[at:at + d]], budget[i])
            at += d
            print(" ".join("%.9f" % x for x in row))


main()
