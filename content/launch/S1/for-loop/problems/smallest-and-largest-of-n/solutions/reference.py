import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                     # viz: read
    small = int(data[1])
    big = small                          # viz: start
    for i in range(2, n + 1):
        x = int(data[i])
        if x < small: small = x
        if x > big: big = x              # viz: update
    print(small, big)                    # viz: print


main()
