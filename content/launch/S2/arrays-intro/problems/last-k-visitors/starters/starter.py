import sys


def last_k(a, k):
    # Return a new array with the last k values of a, in their original order.
    n = len(a)
    r = [0] * k
    # TODO: your code here
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[2 + i])
    r = last_k(a, k)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
