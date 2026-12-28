import sys


def one_shop(truth, guess):
    percents = []
    missed = 0
    for y, p in zip(truth, guess):
        size = p - y if p > y else y - p
        missed += size
        if y != 0:
            percents.append(100.0 * size / y)
    if not percents:
        return -1.0, len(truth), -1.0
    return sum(percents) / len(percents), len(truth) - len(percents), 100.0 * missed / sum(truth)


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        s, d = map(int, lines[at].split())
        for i in range(s):
            truth = [int(x) for x in lines[at + 1 + i].split()]
            guess = [int(x) for x in lines[at + 1 + s + i].split()]
            print("%.6f %d %.6f" % one_shop(truth, guess))
        at += 1 + 2 * s


main()
