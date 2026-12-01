import sys


def is_valid_index(a, k):
    # A real box of a has an index from 0 to len(a) - 1. Check both ends.
    n = len(a)
    return k >= 0 and k < n


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    q = int(data[1 + n])
    pos = 2 + n
    for _ in range(q):
        k = int(data[pos])
        pos += 1
        if is_valid_index(a, k):
            sys.stdout.write(str(a[k]) + "\n")  # viz: hit
        else:
            sys.stdout.write("INVALID\n")  # viz: miss


main()
