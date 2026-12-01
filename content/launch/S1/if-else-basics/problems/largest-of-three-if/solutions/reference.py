import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    best = a                              # viz: start
    if b > best:
        best = b                          # viz: take-b
    if c > best:                          # viz: check-c
        best = c
    print(best)                           # viz: print


main()
