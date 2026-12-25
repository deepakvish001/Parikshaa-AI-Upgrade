import sys
from itertools import product


def main():
    n, w, t, k = map(int, sys.stdin.read().split())
    answer = 0
    for row in product(range(k), repeat=n):
        if all(len(set(row[i:i + w])) >= t for i in range(n - w + 1)):
            answer += 1
    print(answer % 1000000007)


main()
