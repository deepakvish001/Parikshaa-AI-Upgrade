import sys


def fill_squares(sq):
    # Fill every box i with the number of students in block i + 1, that is (i + 1) * (i + 1).
    # TODO: your code here
    pass


def kth_square(sq, k):
    # Return the number of students in block k (k is counted from 1), read from sq.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    sq = [0] * n
    fill_squares(sq)
    out = []
    for p in range(q):
        k = int(data[2 + p])
        out.append(str(kth_square(sq, k)))
    sys.stdout.write("\n".join(out) + "\n")


main()
