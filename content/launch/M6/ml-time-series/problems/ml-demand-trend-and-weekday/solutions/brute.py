import sys


def split_layers(use, period):
    n, h = len(use), period // 2
    level = []
    for day in range(h, n - h):
        s = 0.0
        for j in range(-h, h + 1):
            share = 0.5 if period % 2 == 0 and abs(j) == h else 1.0
            s += share * use[day + j]
        level.append(s / period)
    groups = [[] for _ in range(period)]
    for i, v in enumerate(level):
        groups[(i + h) % period].append(use[i + h] - v)
    means = [sum(g) / len(g) for g in groups]
    middle = sum(means) / period
    rhythm = [v - middle for v in means]
    left = [use[i + h] - v - rhythm[(i + h) % period] for i, v in enumerate(level)]
    return level, rhythm, left


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, period = int(data[at]), int(data[at + 1])
        at += 2
        use = [float(x) for x in data[at:at + n]]
        at += n
        for part in split_layers(use, period):
            print(" ".join("%.6f" % v for v in part))


main()
