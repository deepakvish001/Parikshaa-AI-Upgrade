import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    cuts = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    at = 2 + 2 * n
    for i in range(q):
        l, r = data[at + 2 * i], data[at + 2 * i + 1]
        print(max(0, max(min(e, r) - max(s, l) for s, e in cuts)))


main()
