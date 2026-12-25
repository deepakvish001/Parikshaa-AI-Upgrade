import sys
from itertools import permutations


def main():
    n, a, b = map(int, sys.stdin.read().split())
    total = 0
    for line in permutations(range(n)):
        up = down = 0
        for x, y in zip(line, line[1:]):
            if y > x:
                up, down = up + 1, 0
            else:
                up, down = 0, down + 1
            if up > a or down > b:
                break
        else:
            total += 1
    print(total % 1000000007)


main()
