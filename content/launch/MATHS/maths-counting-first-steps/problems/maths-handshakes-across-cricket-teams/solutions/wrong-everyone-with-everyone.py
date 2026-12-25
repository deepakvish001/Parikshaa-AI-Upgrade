import sys


def handshakes(size, u):
    # size is the list of team sizes, u is the number of umpires. Return the number of handshakes.
    seen = sum(size)
    return seen * (seen - 1) // 2 + u * seen


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(handshakes(data[2:], data[1]))


main()
