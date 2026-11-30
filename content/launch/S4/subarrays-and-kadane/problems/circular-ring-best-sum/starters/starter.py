import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    v = [int(x) for x in data[1:1 + n]]   # v[0..n-1]: shop 1 is v[0], and shop n is next to shop 1
    ans = 0
    # TODO: the best total of a block of consecutive shops around the ring
    sys.stdout.write(str(ans) + "\n")


main()
