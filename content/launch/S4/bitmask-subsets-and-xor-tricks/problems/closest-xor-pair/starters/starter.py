import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best = 0   # TODO: the smallest a[i] ^ a[j] over all pairs i < j
    print(best)


main()
