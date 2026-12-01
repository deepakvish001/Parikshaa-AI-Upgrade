import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pairs = 0
    for i in range(n):
        a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        # TODO: count the earlier tiles that match tile i
    print(pairs)


main()
