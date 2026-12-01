import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # a[0..n-1], the crop of each field
    best = 0
    # TODO: the length of the shortest stretch of fields with at least k different crops, or -1
    sys.stdout.write(f"{best}\n")


main()
