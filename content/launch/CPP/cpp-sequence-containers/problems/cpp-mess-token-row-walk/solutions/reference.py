import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    money = data[2:2 + n]
    for i in range(q):
        l, r = data[2 + n + 2 * i], data[3 + n + 2 * i]
        part = money[l - 1:r]
        if part:
            print(sum(part), max(part))
        else:
            print("0 none")


main()
