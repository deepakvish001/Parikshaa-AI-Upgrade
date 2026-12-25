import sys
import itertools


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a, b = data[:3]
    come = data[3:3 + n]
    go = data[3 + n:]
    low = [n + 1] * n
    high = [0] * n
    for order in itertools.permutations(range(n)):
        if all(a <= go[j] - come[i] <= b for i, j in enumerate(order)):
            for i, j in enumerate(order):
                low[i] = min(low[i], j + 1)
                high[i] = max(high[i], j + 1)
    if high[0] == 0:
        print(-1)
        return
    for i in range(n):
        print(low[i], high[i])


main()
