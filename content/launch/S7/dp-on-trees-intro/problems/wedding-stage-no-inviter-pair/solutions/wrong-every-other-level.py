import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    joy = data[1:1 + n]
    up = data[1 + n:]
    level = [0] * n
    totals = [0, 0]
    for i in range(n):
        if i:
            level[i] = level[up[i - 1] - 1] + 1
        totals[level[i] % 2] += max(0, joy[i])
    print(max(totals))


main()
