import sys


def main():
    data = sys.stdin.read().split()
    m, k, log = int(data[0]), int(data[1]), data[2]
    best = 0
    for i in range(len(log)):
        for j in range(i + 1, len(log) + 1):
            cost = sum((len(run) + m - 1) // m for run in log[i:j].split("0"))
            if cost <= k:
                best = max(best, j - i)
    print(best)


main()
