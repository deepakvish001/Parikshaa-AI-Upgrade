import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    x = [int(v) for v in data[2:2 + n]]
    # TODO: the largest smallest distance between two of the c cows
    ans = 0
    print(ans)


main()
