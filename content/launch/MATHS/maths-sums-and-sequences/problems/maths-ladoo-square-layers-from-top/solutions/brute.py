import sys


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        left = int(data[1 + 2 * i])
        side = int(data[2 + 2 * i])
        layers = 0
        while side * side <= left:
            left -= side * side
            side += 1
            layers += 1
        print(layers, left)


main()
