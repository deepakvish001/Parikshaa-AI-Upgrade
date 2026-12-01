import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + 2 * n:2]]   # s[i]: base price of row i (0-based)
    d = [int(x) for x in data[3:3 + 2 * n:2]]   # d[i]: price of 1 extra night in row i
    # TODO: print the k-th smallest of the n * n prices s[i] + j * d[i] (j = 0 .. n - 1)
    print(0)


main()
