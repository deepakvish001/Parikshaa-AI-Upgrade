import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    prod = 1                    # a product starts at 1, never at 0
    while n > 0:
        d = n % 10              # viz: digit
        prod = prod * d         # viz: multiply
        n = n // 10             # viz: cut
    print(prod)                 # viz: print


main()
