import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    coins = {}
    for i in range(data[0]):
        coins[data[1 + 2 * i]] = data[2 + 2 * i]
    todo = list(coins)
    pushes = 0
    while todo:
        x = todo.pop()
        if coins[x] < 2:
            continue
        coins[x] -= 2
        pushes += 1
        for y in (x - 1, x + 1):
            coins[y] = coins.get(y, 0) + 1
            todo.append(y)
        todo.append(x)
    print(pushes)


main()
