import sys


def rotate_right(a, k):
    # A new list: after k hours, the song from slot i is k slots further on (wrapping at the end).
    n = len(a)
    b = [0] * n
    k = k % n  # viz: reduce
    for i in range(n):
        b[(i + k) % n] = a[i]  # viz: place
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = rotate_right(a, k)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
