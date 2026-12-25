import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    d = data[1:]
    best = 0
    for l in range(len(d)):
        for r in range(l + 2, len(d) + 1):
            best = max(best, (r - l) * sorted(d[l:r])[1])
    print(best)


main()
