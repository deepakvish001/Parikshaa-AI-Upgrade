import sys


def main():
    a, b = sys.stdin.read().split()
    best = 0
    for mask in range(1 << len(a)):
        kept = [a[i] for i in range(len(a)) if mask >> i & 1]
        rest = iter(b)
        if all(c in rest for c in kept):
            best = max(best, len(kept))
    print(len(a) + len(b) - 2 * best)


main()
