import sys
from itertools import combinations


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:]]
    for size in range(n, 0, -1):
        total = 0
        for chosen in combinations(marks, size):
            if all(chosen[i] < chosen[i + 1] for i in range(size - 1)):
                total += 1
        if total:
            print(total % 1000000007)
            return


main()
