import sys


def main():
    a, b = sys.stdin.read().split()
    at = kept = 0
    for c in a:
        p = b.find(c, at)
        if p >= 0:
            kept += 1
            at = p + 1
    print(len(a) + len(b) - 2 * kept)


main()
