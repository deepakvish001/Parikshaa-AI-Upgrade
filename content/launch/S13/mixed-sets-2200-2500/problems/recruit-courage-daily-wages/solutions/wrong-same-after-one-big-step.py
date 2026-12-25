import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    aim = data[2:2 + n]
    step = data[2 + n:2 + 2 * n]
    for j in range(q):
        l, r = data[2 + 2 * n + 2 * j], data[3 + 2 * n + 2 * j]
        courage = coins = 0
        if r - l > 5:
            courage = aim[l]
        for i in range(l - 1, r):
            if courage < aim[i]:
                courage = min(aim[i], courage + step[i])
            else:
                courage = max(aim[i], courage - step[i])
            coins += courage
        print(coins)


main()
