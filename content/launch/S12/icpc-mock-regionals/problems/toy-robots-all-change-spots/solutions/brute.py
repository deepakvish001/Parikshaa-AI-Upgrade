import sys
from itertools import permutations


def main():
    data = sys.stdin.read().split()
    for c in range(int(data[0])):
        n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
        for p in permutations(range(1, n + 1)):
            if all(v != i + 1 for i, v in enumerate(p)) and sum(abs(v - i - 1) for i, v in enumerate(p)) == k:
                print(*p)
                break
        else:
            print(-1)


main()
