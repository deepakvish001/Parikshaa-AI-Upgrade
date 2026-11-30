import sys

sys.setrecursionlimit(20000)

out = []  # the step numbers called, in order


def down_and_back(n):
    # Add n, n - 1, ..., 1 and then 1, 2, ..., n to out, using recursion (no loop).
    # Base case: n == 0. Recursive case: add n, do the trip for n - 1, add n again.
    # TODO: your code here
    return


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    down_and_back(n)
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
