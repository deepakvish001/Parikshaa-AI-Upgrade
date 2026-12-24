import sys


def best_pick(ripe):
    best = [0] * (len(ripe) + 2)
    for i in range(len(ripe)):
        best[i + 2] = max(best[i + 1], best[i] + ripe[i])  # viz: tree
    return best[-1]


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(best_pick(data[1:]))


main()
