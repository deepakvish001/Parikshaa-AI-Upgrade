import sys


def main():
    n = int(sys.stdin.read().split()[0])   # viz: read
    tens = n // 10                         # viz: tens
    ones = n % 10                          # viz: ones
    swapped = ones * 10 + tens             # viz: build
    print(swapped)                         # viz: print


main()
