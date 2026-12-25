import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, at = data[0], [0] + data[1:]
    swaps = []
    for i in range(1, n + 1):
        while at[i] != i:
            j = at[i]
            swaps.append((i, j))
            at[i], at[j] = at[j], at[i]
    print(len(swaps))
    for i, j in swaps:
        print(i, j)


main()
