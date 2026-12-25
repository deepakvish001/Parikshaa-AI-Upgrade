import sys


def main():
    n, k, lo, hi = map(int, sys.stdin.read().split())
    total = 0
    stack = [(0, -1, 0, 0)]
    while stack:
        used, gate, run, prev = stack.pop()
        if used == n:
            if lo <= run <= hi and run != prev:
                total += 1
            continue
        for g in range(k):
            if used == 0:
                stack.append((1, g, 1, 0))
            elif g == gate:
                stack.append((used + 1, g, run + 1, prev))
            elif lo <= run <= hi and run != prev:
                stack.append((used + 1, g, 1, run))
    print(total % 1000000007)


main()
