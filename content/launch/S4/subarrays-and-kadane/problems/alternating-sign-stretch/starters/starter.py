import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[0..n-1]
    best = 0   # TODO: the largest score a[l] - a[l+1] + a[l+2] - ... of a block l..r
    sys.stdout.write(str(best) + "\n")


main()
