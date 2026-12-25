import sys
import itertools


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:n + 1]]
    total = 0
    for x, y, z in itertools.combinations(a, 3):
        if x + y > z and y + z > x and x + z > y:
            total += 1
    print(total)


main()
