import sys


def badge_table(houses, k):
    table = []
    for h in houses:
        table.append([1 if j == h else 0 for j in range(k)])
    return table


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        houses = [int(x) for x in data[at:at + n]]
        at += n
        for row in badge_table(houses, k):
            print(" ".join(str(v) for v in row))


main()
