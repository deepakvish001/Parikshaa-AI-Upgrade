import sys


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q, k = data[0], data[1], data[2]
    log = data[3:3 + n]
    at = 3 + n
    for i in range(q):
        l, r = data[at + 2 * i], data[at + 2 * i + 1]
        seen = {}
        for x in log[l - 1:r]:
            seen[x] = seen.get(x, 0) + 1
        print(sum(1 for c in seen.values() if c >= k))


main()
