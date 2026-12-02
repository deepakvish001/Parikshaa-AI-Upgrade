import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(t) for t in data[1:1 + n]]
    pairs = 0
    # TODO: count the pairs i < j with a[i] * a[j] a perfect square
    sys.stdout.write(str(pairs) + "\n")


main()
