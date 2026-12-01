import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    prod = n * (n + 1)          # viz: multiply
    total = prod // 2           # viz: halve
    print(total)                # viz: print


main()
