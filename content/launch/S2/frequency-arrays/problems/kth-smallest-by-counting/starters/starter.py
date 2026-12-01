import sys


def kth_smallest_values(a, ks):
    # For every k in ks, find the k-th smallest value of a, counting repeats,
    # and return the answers as a list, in the order of the queries.
    # TODO: your code here
    return [0] * len(ks)


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ks = [int(x) for x in data[2 + n:2 + n + q]]
    answers = kth_smallest_values(a, ks)
    sys.stdout.write("\n".join(map(str, answers)) + "\n")


main()
