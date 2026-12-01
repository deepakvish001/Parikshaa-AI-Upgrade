import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    total = 0
    # TODO: the sum of the OR of every stretch a[l..r]
    print(total)


main()
