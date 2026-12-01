import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                        # viz: read
    hundreds = n // 100                     # viz: hundreds
    tens = n // 10 % 10                     # viz: tens
    ones = n % 10                           # viz: ones
    total = hundreds + tens + ones          # viz: add
    print(total)                            # viz: print


main()
