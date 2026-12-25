import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    have = data[1: 1 + m]
    rate = data[1 + m:]
    trades = 0
    moved = True
    while moved:
        moved = False
        for i in range(m - 1):
            if have[i] >= rate[i]:
                have[i] -= rate[i]
                have[i + 1] += 1
                trades += 1
                moved = True
    print(trades, sum(have))


main()
