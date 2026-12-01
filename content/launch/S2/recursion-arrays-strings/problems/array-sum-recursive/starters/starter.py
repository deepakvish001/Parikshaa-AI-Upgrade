import sys

sys.setrecursionlimit(20000)


def sum_from(a, i):
    # Return a[i] + a[i + 1] + ... + a[n - 1], using recursion (no loop).
    # Base case: i == len(a), nothing is left. Recursive case: a[i] + sum_from(a, i + 1).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(sum_from(a, 0)) + "\n")


main()
