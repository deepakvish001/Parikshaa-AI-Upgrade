import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    red = [int(x) for x in data[1:1 + n]]
    green = [int(x) for x in data[1 + n:]]
    total = 0
    for x in red:
        y = max(green, key=lambda g: x ^ g)
        green.remove(y)
        total += x ^ y
    print(total)


main()
