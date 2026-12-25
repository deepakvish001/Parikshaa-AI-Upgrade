import sys


def main():
    n, k = map(int, sys.stdin.read().split())
    total = 0
    for x in range(1, n + 1):
        kept = [0]
        for ch in str(x):
            kept += [v * 10 + int(ch) for v in kept]
        if any(v > 0 and v % k == 0 for v in kept):
            total += 1
    print(total)


main()
