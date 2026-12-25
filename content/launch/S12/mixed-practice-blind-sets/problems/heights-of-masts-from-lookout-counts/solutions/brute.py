import sys
from itertools import product


def seen(h, i):
    return sum(1 for j in range(i + 1, len(h)) if all(h[k] < h[j] for k in range(i + 1, j)))


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:]]
    for top in range(1, n + 1):
        for h in product(range(1, top + 1), repeat=n):
            if all(seen(h, i) == v[i] for i in range(n - 1, -1, -1)):
                print(*h)
                return
    print(-1)


main()
