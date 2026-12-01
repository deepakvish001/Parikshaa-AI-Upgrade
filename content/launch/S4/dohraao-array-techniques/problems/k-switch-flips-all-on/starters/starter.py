import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = data[2].decode()   # s[i] is lamp i + 1: '1' = on, '0' = off
    presses = 0
    # TODO: the fewest presses that turn every lamp on, or -1
    print(presses)


main()
