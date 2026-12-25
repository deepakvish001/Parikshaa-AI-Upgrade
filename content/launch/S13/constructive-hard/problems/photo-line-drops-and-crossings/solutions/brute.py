import sys
from itertools import permutations


def main():
    n, d, k = map(int, sys.stdin.read().split())
    for line in permutations(range(1, n + 1)):
        drops = sum(line[i] > line[i + 1] for i in range(n - 1))
        if drops == d and sum(line[i] > line[j] for j in range(n) for i in range(j)) == k:
            print(*line)
            return
    print(-1)


main()
