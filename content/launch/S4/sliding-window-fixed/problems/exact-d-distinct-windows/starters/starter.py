import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, d = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]   # a[0..n-1]: song 1 is a[0]
    # TODO: count the windows of k songs with exactly d different songs
    good = 0
    print(good)


main()
