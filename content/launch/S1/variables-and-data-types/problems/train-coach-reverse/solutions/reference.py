import sys


def main():
    data = sys.stdin.read().split()
    a, b, c, d = int(data[0]), int(data[1]), int(data[2]), int(data[3])   # viz: read
    temp = a
    a = d
    d = temp                            # viz: swap-ends
    temp = b
    b = c
    c = temp                            # viz: swap-middle
    print(a, b, c, d)                   # viz: print


main()
