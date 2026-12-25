import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, C = data[0], data[1]
    best = {0: 0}
    for i in range(n):
        new = {}
        for left, damage in best.items():
            level = left + data[2 + i]
            for x in range(level + 1):
                stay = level - x
                if stay > C or (i == n - 1 and stay):
                    continue
                value = damage + x * x
                if stay not in new or value < new[stay]:
                    new[stay] = value
        best = new
    print(best[0])


main()
