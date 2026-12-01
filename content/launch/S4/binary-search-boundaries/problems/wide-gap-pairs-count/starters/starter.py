import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]   # joining days, non-decreasing
    cnt = 0
    # TODO: count the pairs i < j with a[j] - a[i] >= d
    sys.stdout.write(str(cnt) + "\n")


main()
