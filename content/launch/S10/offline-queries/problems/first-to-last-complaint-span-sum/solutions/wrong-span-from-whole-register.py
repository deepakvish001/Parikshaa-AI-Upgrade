import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    log = data[2:2 + n]
    at = 2 + n
    for i in range(q):
        l, r = data[at + 2 * i], data[at + 2 * i + 1]
        first, total = {}, {}
        for p in range(l - 1, r):
            h = log[p]
            first.setdefault(h, log.index(h))
            total[h] = p - first[h]
        print(sum(total.values()))


main()
