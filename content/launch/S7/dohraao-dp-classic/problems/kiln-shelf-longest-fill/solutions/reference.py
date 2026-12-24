import sys


def longest_fill(L, w):
    can = [0] * (L + 1)
    can[0] = 1
    for x in w:
        for t in range(L, x - 1, -1):
            if can[t - x]:
                can[t] = 1
        best = max(t for t in range(L + 1) if can[t])  # viz: pot
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_fill(data[1], data[2:]))


main()
