import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(t) for t in data[2:2 + n]]
    pairs = 0
    # TODO: count the pairs i < j with a[i] ^ a[j] == x
    print(pairs)


main()
