import sys


def evens_first(a):
    # A new list: every even value in its old order, then every odd value in its old order.
    n = len(a)
    b = [0] * n
    j = 0
    for x in a:
        if x % 2 == 0:
            b[j] = x  # viz: even
            j += 1
    for x in a:
        if x % 2 != 0:
            b[j] = x  # viz: odd
            j += 1
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    b = evens_first(a)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
