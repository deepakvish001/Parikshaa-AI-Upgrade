import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, h = data[0], data[1:]
    if n == 1:
        print(1)
        print(1)
        return
    for size in range(n - 2, -1, -1):
        for middle in combinations(range(1, n - 1), size):
            route = [0, *middle, n - 1]
            if all(h[a] < h[b] for a, b in zip(route, route[1:])):
                print(len(route))
                print(*[i + 1 for i in route])
                return
    print(-1)


main()
