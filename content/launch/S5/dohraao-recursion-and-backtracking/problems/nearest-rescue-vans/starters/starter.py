import sys


def call_vans(p, x, k):
    # Return (the number of the k-th nearest van, the total distance of the k nearest vans).
    # Nearer comes first; on equal distance the smaller van number comes first.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    # read the input, solve, print
    n, k, x = int(data[0]), int(data[1]), int(data[2])
    p = [int(v) for v in data[3:3 + n]]
    van, total = call_vans(p, x, k)
    print(van, total)


main()
