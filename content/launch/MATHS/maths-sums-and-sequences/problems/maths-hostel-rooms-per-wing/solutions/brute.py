import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    rooms = empty = 0
    for x in data[2:2 + n]:
        left = int(x)
        while left > 0:
            rooms += 1
            if left < k:
                empty += k - left
            left -= k
    print(rooms, empty)


main()
