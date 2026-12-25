import sys


def main():
    data = sys.stdin.read().split()
    for x in map(int, data[1:]):
        ones = bin(x).count("1")
        up = x + 1
        while up < 2 ** 30 and bin(up).count("1") != ones:
            up += 1
        down = x - 1
        while down > 0 and bin(down).count("1") != ones:
            down -= 1
        print(up if up < 2 ** 30 else -1, down if down > 0 else -1)


main()
