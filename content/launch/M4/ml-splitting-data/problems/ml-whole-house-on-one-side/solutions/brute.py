import sys


def split_houses(house, order, percent):
    n = len(house)
    test = []
    for h in order[:-1]:
        test += [i for i in range(n) if house[i] == h]
        if 100 * len(test) >= percent * n:
            break
    inside = set(test)
    return [i for i in range(n) if i not in inside], sorted(test)


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n, h, percent = data[at], data[at + 1], data[at + 2]
        at += 3
        house = data[at:at + n]
        at += n
        order = data[at:at + h]
        at += h
        train, test = split_houses(house, order, percent)
        print(len(train), len(test))
        print(*train)
        print(*test)


main()
