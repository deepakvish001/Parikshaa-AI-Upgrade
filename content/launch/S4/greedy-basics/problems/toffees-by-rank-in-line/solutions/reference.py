import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    marks = [int(x) for x in data[1:1 + n]]
    # left[i]: toffees child i needs because of the children on its left
    left = [1] * n
    # right[i]: toffees child i needs because of the children on its right
    right = [1] * n
    for i in range(1, n):
        left[i] = left[i - 1] + 1 if marks[i] > marks[i - 1] else 1   # viz: left
    for i in range(n - 2, -1, -1):
        right[i] = right[i + 1] + 1 if marks[i] > marks[i + 1] else 1   # viz: right
    # each child gets the larger of the 2 needs; Python ints never overflow
    total = 0
    for i in range(n):
        total += max(left[i], right[i])
    sys.stdout.write(str(total) + "\n")


main()
