import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    pairs2 = n * (n - 1)        # viz: product
    shakes = pairs2 // 2        # viz: halve
    print(shakes)               # viz: print


main()
