import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])   # viz: read
    product = a * b                     # viz: multiply
    print(product)                      # viz: print


main()
