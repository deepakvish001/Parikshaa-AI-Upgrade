import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                        # viz: read
    product = n * (n + 1) * (2 * n + 1)     # viz: product
    squares = product // 6                  # viz: divide
    print(squares)                          # viz: print


main()
