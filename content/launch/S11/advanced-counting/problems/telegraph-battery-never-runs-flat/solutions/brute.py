import sys
from itertools import combinations


def main():
    s, a, b, k = map(int, sys.stdin.read().split())
    good = 0
    for sends in combinations(range(a + b), b):
        chosen = set(sends)
        level = s
        for slot in range(a + b):
            level += -k if slot in chosen else 1
            if level < 0:
                break
        else:
            good += 1
    print(good % 1000000007)


main()
