import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, a = data[0], data[1:]
    best = 0
    for mask in range(1 << n):
        kept = [a[i] for i in range(n) if mask >> i & 1]
        if kept == sorted(kept):
            best = max(best, len(kept))
    print(n - best)


main()
