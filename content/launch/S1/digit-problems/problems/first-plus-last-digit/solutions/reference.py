import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                    # viz: read
    last = n % 10                       # viz: last
    while n >= 10:                      # stop when only 1 digit is left
        n = n // 10                     # viz: cut
    first = n                           # viz: first
    print(first + last)                 # viz: print


main()
