import sys


def main():
    from itertools import permutations
    data = list(map(int, sys.stdin.read().split()))
    n, slips = data[0], data[1:]
    total = 0
    for row in permutations(range(1, n + 1)):
        good = True
        for i, h in enumerate(row):
            taller = 0
            if i > 0 and row[i - 1] > h:
                taller += 1
            if i + 1 < n and row[i + 1] > h:
                taller += 1
            if slips[h - 1] != -1 and slips[h - 1] != taller:
                good = False
                break
        if good:
            total += 1
    print(total % 998244353)


main()
