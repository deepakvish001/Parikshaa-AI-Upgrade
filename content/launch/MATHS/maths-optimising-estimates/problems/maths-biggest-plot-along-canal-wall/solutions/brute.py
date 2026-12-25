import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        money, p, q = int(data[3 * i + 1]), int(data[3 * i + 2]), int(data[3 * i + 3])
        side = 2 * q
        best, at = 0, 0
        x = 1
        while p * x + side <= money:
            area = x * ((money - p * x) // side)
            if area > best:
                best, at = area, x
            x += 1
        print(best, at)


main()
