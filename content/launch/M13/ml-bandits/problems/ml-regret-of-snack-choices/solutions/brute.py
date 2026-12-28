import sys


def regret_log(means, picks, rewards):
    gaps = []
    for a in picks:
        best = means[0]
        for m in means:
            if m > best:
                best = m
        gaps.append(best - means[a])
    total = [sum(gaps[:i + 1]) for i in range(len(gaps))]
    return total, [r / (i + 1) for i, r in enumerate(total)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, n = int(data[at]), int(data[at + 1])
        at += 2
        means = [float(x) for x in data[at:at + k]]
        at += k
        picks = [int(x) for x in data[at:at + n]]
        at += n
        rewards = [float(x) for x in data[at:at + n]]
        at += n
        total, rate = regret_log(means, picks, rewards)
        print(" ".join("%.6f" % x for x in total))
        print(" ".join("%.6f" % x for x in rate))


main()
