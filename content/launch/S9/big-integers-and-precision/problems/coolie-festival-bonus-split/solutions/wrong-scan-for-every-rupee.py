import sys


def main():
    data = sys.stdin.read().split()
    n, money = int(data[0]), int(data[1])
    bags = [int(x) for x in data[2:2 + n]]
    total = sum(bags)
    pay = [money * b // total for b in bags]
    rest = [money * b % total for b in bags]
    for _ in range(money - sum(pay)):
        chosen = 0
        for i in range(1, n):
            if rest[i] > rest[chosen]:
                chosen = i
        pay[chosen] += 1
        rest[chosen] = -1
    print(*pay)


main()
