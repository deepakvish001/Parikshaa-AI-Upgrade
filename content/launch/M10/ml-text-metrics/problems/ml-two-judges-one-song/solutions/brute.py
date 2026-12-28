import sys


def agreement(first, second):
    n = len(first)
    same = 0
    luck = 0
    for i in range(n):
        if first[i] == second[i]:
            same += 1
        for j in range(n):
            if first[i] == second[j]:
                luck += 1
    if luck == n * n:
        return same / n, 1.0, 1.0
    return same / n, luck / (n * n), (same * n - luck) / (n * n - luck)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n = data[at]
        at += 2
        print("%.6f %.6f %.6f" % agreement(data[at:at + n], data[at + n:at + 2 * n]))
        at += 2 * n


main()
