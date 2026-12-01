import sys


def kth_char(s, k):
    # s is pairs of a small letter and a number (1 to 10^9), like "r3g2b1".
    # Return the k-th letter (k starts from 1) of the long word that s stands for,
    # without writing that word out.
    # TODO: your code here
    return "?"


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        out.append(kth_char(data[1 + 2 * q], int(data[2 + 2 * q])))
    sys.stdout.write("\n".join(out) + "\n")


main()
