import sys


def last_k(a, k):
    # The last k boxes are a[n - k], a[n - k + 1], ..., a[n - 1]. Copy them in this order.
    n = len(a)
    r = [0] * k
    for j in range(k):
        r[j] = a[n - k + j]  # viz: copy
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    r = last_k(a, k)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
