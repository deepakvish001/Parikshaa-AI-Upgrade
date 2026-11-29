import sys

sys.setrecursionlimit(20000)

out = []  # the numbers called out, in order


def count_up(n):
    # Add 1, 2, ..., n to out, in this order, using recursion (no loop).
    # Base case: n == 0. Recursive case: count up to n - 1 first, then add n.
    # TODO: your code here
    return


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    count_up(n)
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
