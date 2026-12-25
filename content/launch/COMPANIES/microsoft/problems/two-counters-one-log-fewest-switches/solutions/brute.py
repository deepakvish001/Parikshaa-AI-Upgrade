import sys
from itertools import combinations


def main():
    a, b, c = sys.stdin.read().split()
    best = -1
    for chosen in combinations(range(len(c)), len(a)):
        mine = set(chosen)
        first = "".join(c[i] for i in range(len(c)) if i in mine)
        second = "".join(c[i] for i in range(len(c)) if i not in mine)
        if first == a and second == b:
            changes = sum((i in mine) != (i - 1 in mine) for i in range(1, len(c)))
            if best < 0 or changes < best:
                best = changes
    print(best)


main()
