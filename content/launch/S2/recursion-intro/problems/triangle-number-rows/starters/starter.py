import sys

sys.setrecursionlimit(20000)

out = []  # append T(1), T(2), ..., T(n) here, in this order


def triangle(k):
    # Return T(k) = T(k - 1) + k, and append T(k) to out on the way back up.
    # TODO: your code here
    return 0


def main():
    n = int(sys.stdin.buffer.read().split()[0])
    triangle(n)
    sys.stdout.write(" ".join(map(str, out)) + "\n")


main()
