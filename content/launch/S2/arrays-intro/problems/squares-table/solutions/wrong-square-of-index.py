import sys


# Wrong: squares the box number i instead of the block number i + 1, so box 0 holds 0
# and every answer is the square of k - 1.
def fill_squares(sq):
    for i in range(len(sq)):
        sq[i] = i * i


def kth_square(sq, k):
    return sq[k - 1]


data = sys.stdin.buffer.read().split()
n, q = int(data[0]), int(data[1])
sq = [0] * n
fill_squares(sq)
print("\n".join(str(kth_square(sq, int(data[2 + p]))) for p in range(q)))
