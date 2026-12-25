import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, k, d = data[:4]
    log = data[4:4 + 2 * n]
    asks = data[4 + 2 * n:]
    for j in range(q):
        l, r = asks[2 * j], asks[2 * j + 1]
        seen = {}
        for i in range(l - 1, r):
            seen.setdefault(log[2 * i + 1], []).append(log[2 * i])
        total = 0
        for minutes in seen.values():
            for a in range(len(minutes) - k + 1):
                if minutes[a + k - 1] - minutes[a] <= d:
                    total += 1
                    break
        print(total)


main()
