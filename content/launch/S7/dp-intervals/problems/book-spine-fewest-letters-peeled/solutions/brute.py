import sys


def main():
    s = sys.stdin.read().strip()
    n = len(s)
    best = 0
    for mask in range(1, 1 << n):
        kept = [s[i] for i in range(n) if mask >> i & 1]
        if len(kept) > best and kept == kept[::-1]:
            best = len(kept)
    print(n - best)


main()
