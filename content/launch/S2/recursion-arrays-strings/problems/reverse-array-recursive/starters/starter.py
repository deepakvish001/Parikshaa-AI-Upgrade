import sys

sys.setrecursionlimit(20000)


def reverse_from(a, i):
    # Reverse a in place, using recursion (no loop). Let j = len(a) - 1 - i.
    # Base case: i >= j, nothing is left to swap. Otherwise swap a[i] and a[j], then call reverse_from(a, i + 1).
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    reverse_from(a, 0)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
