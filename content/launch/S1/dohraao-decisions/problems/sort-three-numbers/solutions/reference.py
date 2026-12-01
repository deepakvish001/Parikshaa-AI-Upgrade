import sys


def main():
    data = sys.stdin.read().split()
    a, b, c = int(data[0]), int(data[1]), int(data[2])   # viz: read
    if a > b: a, b = b, a                                # viz: swap1
    if b > c: b, c = c, b                                # viz: swap2
    if a > b: a, b = b, a                                # viz: swap3
    print(a, b, c)                                       # viz: print


main()
