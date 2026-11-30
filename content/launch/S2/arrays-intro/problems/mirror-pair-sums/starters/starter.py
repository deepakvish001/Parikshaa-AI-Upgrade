import sys


def mirror_pair_sums(a):
    # Return a list of (n + 1) // 2 sums: box i plus its mirror box n - 1 - i.
    # For odd n the middle box is its own mirror, so it is added to itself.
    n = len(a)
    m = (n + 1) // 2
    r = [0] * m
    # TODO: your code here
    return r


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    r = mirror_pair_sums(a)
    sys.stdout.write(" ".join(map(str, r)) + "\n")


main()
