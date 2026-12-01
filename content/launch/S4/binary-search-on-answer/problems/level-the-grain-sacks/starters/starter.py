import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    # TODO: print the smallest possible weight of the heaviest sack
    print(0)


main()
