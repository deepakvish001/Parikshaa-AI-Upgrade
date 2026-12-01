import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    best = 0
    for i in range(n):
        x, y = int(data[1 + 2 * i]), int(data[2 + 2 * i])   # stall i
        # TODO: find the ray of this stall and count it
    print(best)


main()
