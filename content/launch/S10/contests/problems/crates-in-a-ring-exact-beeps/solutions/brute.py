import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    for i in range(data[0]):
        n, k = data[1 + 2 * i], data[2 + 2 * i]
        for places in combinations(range(n), n // 2):
            even = [0] * n
            for p in places:
                even[p] = 1
            if sum(even[j] != even[j - 1] for j in range(n)) == k:
                two, one = iter(range(2, n + 1, 2)), iter(range(1, n + 1, 2))
                print(*[next(two) if e else next(one) for e in even])
                break
        else:
            print(-1)


main()
