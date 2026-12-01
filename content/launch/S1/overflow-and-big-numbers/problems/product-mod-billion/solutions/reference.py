import sys


def main():
    data = sys.stdin.read().split()
    a, b, m = int(data[0]), int(data[1]), int(data[2])   # viz: read
    product = a * b                                      # viz: product
    code = product % m                                   # viz: mod
    print(code)                                          # viz: print


main()
