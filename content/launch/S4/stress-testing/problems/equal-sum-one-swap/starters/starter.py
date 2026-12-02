import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = [int(x) for x in data[2 + n:2 + n + m]]
    ans = "0 0"   # TODO: a pair "i j" whose swap makes the totals equal, or -1
    sys.stdout.write(ans + "\n")


main()
