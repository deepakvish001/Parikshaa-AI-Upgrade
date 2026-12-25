import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [0] + [int(x) for x in data[1:n + 1]]
    up = [0, 0] + [int(x) for x in data[n + 1:]]
    total = 0
    for i in range(2, n + 1):
        best = 10**18
        at = i
        while at != 1:
            at = up[at]
            best = min(best, abs(s[i] - s[at]))
        total += best
    print(total)


main()
