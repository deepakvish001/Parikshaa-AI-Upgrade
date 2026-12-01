import sys

sys.setrecursionlimit(20000)


def sum_to(n):
    # Return 1 + 2 + ... + n, using recursion (no loop).
    # Base case: n == 0. Recursive case: use sum_to(n - 1).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(sum_to(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
