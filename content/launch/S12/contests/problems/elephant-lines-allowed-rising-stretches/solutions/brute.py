import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    allowed = set(data[2:])
    good = 0
    for line in permutations(range(n)):
        size = 1
        fine = True
        for i in range(1, n):
            if line[i] > line[i - 1]:
                size += 1
            else:
                if size not in allowed:
                    fine = False
                    break
                size = 1
        if fine and size in allowed:
            good += 1
    print(good % 998244353)


main()
