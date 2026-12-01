import sys


def neighbour_sum(a):
    # A new array of the same size. Box i gets the left neighbour plus the right neighbour;
    # a neighbour that does not exist counts as 0.
    n = len(a)
    b = [0] * n
    for i in range(n):
        left = 0
        if i > 0:
            left = a[i - 1]
        right = 0
        if i < n - 1:
            right = a[i + 1]
        b[i] = left + right  # viz: sum
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    b = neighbour_sum(a)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
