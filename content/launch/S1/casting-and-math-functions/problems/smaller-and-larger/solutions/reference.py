import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])     # viz: read
    low = min(a, b)                       # viz: small
    high = max(a, b)                      # viz: large
    print(low, high)                      # viz: print


main()
