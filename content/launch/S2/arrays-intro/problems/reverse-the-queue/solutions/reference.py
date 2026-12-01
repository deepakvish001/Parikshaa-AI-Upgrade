import sys


def reverse_queue(a):
    # A new array of the same size. Box j gets the j-th person counted from the back.
    n = len(a)
    r = [0] * n
    j = 0
    for i in range(n - 1, -1, -1):
        r[j] = a[i]  # viz: fill
        j += 1
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    r = reverse_queue(a)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
