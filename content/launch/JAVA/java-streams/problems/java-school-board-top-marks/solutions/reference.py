import sys


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    marks = d[2:2 + n]
    top = sorted(set(marks), reverse=True)[:k]
    for row in (top, marks):
        print(" ".join(map(str, row)) if row else "NONE")


main()
