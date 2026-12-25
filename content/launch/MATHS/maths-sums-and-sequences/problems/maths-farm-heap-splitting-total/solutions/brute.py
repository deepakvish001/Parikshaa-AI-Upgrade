import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    top = max(data[2::2])
    cost = [0, 0]
    for m in range(2, top + 1):
        cost.append(m + cost[m // 2] + cost[m - m // 2])
    for i in range(data[0]):
        l, r = data[1 + 2 * i], data[2 + 2 * i]
        print(sum(cost[l:r + 1]) % 1000000007)


main()
