import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n, m, t = int(data[0]), int(data[1]), int(data[2])
    bad = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    total = 0
    for plan in itertools.permutations(range(1, m + 1), n):
        if sum(1 for i in range(n) if plan[i] in bad[i]) == t:
            total += 1
    print(total % 998244353)


main()
