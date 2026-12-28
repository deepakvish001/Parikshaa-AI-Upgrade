import sys


def runs_mean_and_variance(runs, chance):
    mean = 0.0
    for i in range(len(runs)):
        mean += runs[i] * chance[i]
    spread = 0.0
    for i in range(len(runs)):
        away = runs[i] - mean
        spread += chance[i] * away * away
    return mean, spread


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        at += 1
        runs = [int(x) for x in data[at:at + k]]
        at += k
        chance = [float(x) for x in data[at:at + k]]
        at += k
        print("%.6f %.6f" % runs_mean_and_variance(runs, chance))


main()
