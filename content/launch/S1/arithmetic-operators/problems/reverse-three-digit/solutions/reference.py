import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                                # viz: read
    ones = n % 10                                   # viz: ones
    tens = n // 10 % 10                             # viz: tens
    hundreds = n // 100                             # viz: hundreds
    rev = ones * 100 + tens * 10 + hundreds         # viz: build
    print(rev)                                      # viz: print


main()
