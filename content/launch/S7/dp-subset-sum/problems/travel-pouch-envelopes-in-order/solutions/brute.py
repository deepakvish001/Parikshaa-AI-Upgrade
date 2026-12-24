import sys


def main():
    data = sys.stdin.read().split()
    n, c, t = int(data[0]), int(data[1]), int(data[2])
    w = [int(x) for x in data[3:]]

    def go(i, money):
        if money < 0 or money > c:
            return 0
        if i == n:
            return 1 if money == t else 0
        return go(i + 1, money + w[i]) + go(i + 1, money - w[i])

    print(go(0, 0) % 1000000007)


main()
