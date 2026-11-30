import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # a[0..n-1]
    ans = 0   # TODO: the largest total of 2 blocks of days that do not share a day
    sys.stdout.write(str(ans) + "\n")


main()
