import sys


def longest_fill(L, w):
    best = 0
    for x in sorted(w, reverse=True):
        if best + x <= L:
            best += x
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(longest_fill(data[1], data[2:]))


main()
