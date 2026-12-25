import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        v, r, c, T = map(int, data[1 + 4 * i:5 + 4 * i])
        left, dry = v, 0
        for minute in range(1, T + 1):
            if left <= 0:
                dry += 1
            left -= r
            if minute % c == 0 and left <= 0:
                left = v
        print(dry)


main()
