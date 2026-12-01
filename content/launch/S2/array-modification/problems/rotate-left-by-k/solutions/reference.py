import sys


def rotate_left(a, k):
    # A new list: after k days, box i holds the student who was k places further down.
    n = len(a)
    b = [0] * n
    k = k % n  # viz: reduce
    for i in range(n):
        b[i] = a[(i + k) % n]  # viz: copy
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = rotate_left(a, k)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
