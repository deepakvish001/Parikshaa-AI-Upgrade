import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, limit = data[0], data[1]
    link = [None, None] + [(data[2 * i - 2], data[2 * i - 1]) for i in range(2, n + 1)]
    out = []
    for v in range(2, n + 1):
        at, value, best, steps = v, 0, 0, 0
        while at != 1 and steps < limit:
            p, m = link[at]
            value ^= m
            best = max(best, value)
            at = p
            steps += 1
        out.append(best)
    print(*out)


main()
