import sys


def trailing_zeros(n):
    # Return how many zeros are at the end of n! (n factorial).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        n = int(data[1 + k])
        out.append(str(trailing_zeros(n)))
    sys.stdout.write("\n".join(out) + "\n")


main()
