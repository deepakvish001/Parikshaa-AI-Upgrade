import sys


def plan_swaps(n, home):
    # home[i] (i = 1..n) is where the sari on hook i belongs. Return a list of (i, j) swaps.
    at = home[:]
    swaps = []
    for target in range(n, 0, -1):
        pos = at.index(target)
        for j in range(pos + 1, target + 1):
            if at[j] <= pos:
                swaps.append((pos, j))  # viz: swap
                at[pos], at[j] = at[j], at[pos]
                pos = j
    return swaps


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    home = [0] + data[1:]
    swaps = plan_swaps(n, home)
    print(len(swaps))
    for i, j in swaps:
        print(i, j)


main()
