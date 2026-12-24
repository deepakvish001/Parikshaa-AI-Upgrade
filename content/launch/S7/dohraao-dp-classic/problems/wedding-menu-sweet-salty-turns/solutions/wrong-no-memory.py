import sys


def longest_feast(a, b):
    sys.setrecursionlimit(10000)
    def go(i, j, last):
        if i == len(a) or j == len(b):
            return 0
        top = max(go(i + 1, j, last), go(i, j + 1, last))
        if a[i] == b[j] and a[i].isupper() != last:
            top = max(top, 1 + go(i + 1, j + 1, a[i].isupper()))
        return top
    return go(0, 0, None)


def main():
    a, b = sys.stdin.read().split()
    print(longest_feast(a, b))


main()
