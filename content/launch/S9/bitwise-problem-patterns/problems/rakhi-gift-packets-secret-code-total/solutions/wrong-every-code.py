import sys


def main():
    data = sys.stdin.read().split()
    n, S = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:]]
    ways, smallest = 0, -1
    for x in range(1 << 30):
        if sum(v ^ x for v in a) == S:
            ways += 1
            if smallest < 0:
                smallest = x
    print(ways, smallest)


main()
