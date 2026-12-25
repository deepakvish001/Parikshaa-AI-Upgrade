import sys


def one(x1, y1, x2, y2):
    if x1 == x2:
        return sum(1 for y in range(min(y1, y2), max(y1, y2) + 1) if (x1 + y) % 2 == 0)
    total = 0
    for x in range(min(x1, x2), max(x1, x2) + 1):
        top = (x - x1) * (y2 - y1)
        if top % (x2 - x1) == 0 and (x + y1 + top // (x2 - x1)) % 2 == 0:
            total += 1
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for i in range(data[0]):
        print(one(*data[1 + 4 * i:5 + 4 * i]))


main()
