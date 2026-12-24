import sys


def first_take(n, sizes):
    good = [[] for _ in range(n + 1)]
    for r in range(1, n + 1):
        for x in sizes:
            if x > r:
                break
            after = good[r - x]
            if not after or (len(after) == 1 and after[0] == x):
                good[r].append(x)  # viz: win
                if len(good[r]) == 1:
                    break
    return good[n][0] if good[n] else 0


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    print(first_take(n, data[2:2 + m]))


main()
