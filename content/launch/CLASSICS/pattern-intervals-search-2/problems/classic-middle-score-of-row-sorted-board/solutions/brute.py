import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    points = sorted(data[2:])
    print(points[len(points) // 2])


main()
