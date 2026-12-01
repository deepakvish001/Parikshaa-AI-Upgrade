import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    p = [int(x) for x in data[2:2 + n]]
    total = sum(p)
    # The m = n - k cards Meena does NOT take always form 1 block in the middle of the row.
    # Taking the best k cards = leaving the block of m cards with the smallest sum.
    m = n - k
    win = 0
    for i in range(m):
        win += p[i]
    low = win  # viz: first
    # The block that ends at card i (0-based) is i - m + 1 .. i. With m = 0 every block is empty and sums to 0.
    for i in range(m, n):
        win += p[i] - p[i - m]  # viz: slide
        if win < low:
            low = win  # viz: better
    sys.stdout.write(f"{total - low}\n")


main()
