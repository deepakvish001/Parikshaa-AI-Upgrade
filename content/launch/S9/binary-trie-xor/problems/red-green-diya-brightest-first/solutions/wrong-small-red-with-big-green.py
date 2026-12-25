import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    red = sorted(int(x) for x in data[1:1 + n])
    green = sorted((int(x) for x in data[1 + n:]), reverse=True)
    print(sum(x ^ y for x, y in zip(red, green)))


main()
