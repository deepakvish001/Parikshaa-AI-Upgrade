import sys


def main():
    n, s = map(int, sys.stdin.read().split())
    total = sum(range(s, s + n))
    best, pick = None, 0
    for mask in range(1 << n):
        left = sum(s + i for i in range(n) if mask >> i & 1)
        diff = abs(total - 2 * left)
        if best is None or diff < best:
            best, pick = diff, mask
    print(best)
    print("".join("L" if pick >> i & 1 else "R" for i in range(n)))


main()
