import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, m, k = int(data[0]), int(data[1]), int(data[2])
    b = [int(v) for v in data[3:3 + n]]
    # TODO: the smallest day on which m garlands of k neighbouring flowers can be made, or -1
    ans = 0
    print(ans)


main()
