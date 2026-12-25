import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, m = data[0], data[1]
    a = data[2:2 + n]
    b = data[2 + n:2 + n + m]
    for k in range(min(n, m), 0, -1):
        for group in combinations(a, k):
            rest = iter(b)
            if all(x in rest for x in group):
                print(k)
                return
    print(0)


main()
