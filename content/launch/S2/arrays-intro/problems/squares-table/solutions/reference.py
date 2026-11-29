import sys


def fill_squares(sq):
    # Box i is block i + 1, which has (i + 1) * (i + 1) students.
    n = len(sq)
    for i in range(n):
        side = i + 1
        sq[i] = side * side  # viz: fill


def kth_square(sq, k):
    # Block k (counted from 1) lives in box k - 1.
    return sq[k - 1]  # viz: ask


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
