import sys


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, laps, decay = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        log = []
        for _ in range(n):
            log.append([float(v) for v in data[at:at + k]])
            at += k
        shadow = [0.0] * k
        ones = 0.0
        step = 0
        for _ in range(laps):
            for row in log:
                step += 1
                keep = min(decay, (1 + step) / (10 + step))
                for j in range(k):
                    shadow[j] = keep * shadow[j] + (1 - keep) * row[j]
                ones = keep * ones + (1 - keep)
        print(" ".join("%.8f" % v for v in shadow))
        print(" ".join("%.8f" % (v / ones) for v in shadow))


main()
