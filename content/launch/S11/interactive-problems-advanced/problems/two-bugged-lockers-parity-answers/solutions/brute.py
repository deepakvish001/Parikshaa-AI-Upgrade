import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        marked = sorted([int(data[2 + 3 * i]), int(data[3 + 3 * i])])
        print(*marked)


main()
