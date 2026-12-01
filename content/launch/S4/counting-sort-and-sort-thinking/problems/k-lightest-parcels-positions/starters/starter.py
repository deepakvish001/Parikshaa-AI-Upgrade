import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]   # w[0] is the parcel at position 1
    out = []
    # TODO: the positions of the k lightest parcels, in increasing order
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
