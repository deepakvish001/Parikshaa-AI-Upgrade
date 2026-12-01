import sys


def main():
    n = int(sys.stdin.read().split()[0])                           # viz: read
    d1, d2, d3, d4 = n // 1000, n // 100 % 10, n // 10 % 10, n % 10  # viz: digits
    s = d1 + d2 + d3 + d4                                          # viz: sum
    rev = d4 * 1000 + d3 * 100 + d2 * 10 + d1                      # viz: rev
    print(str(s) + " " + str(rev))                                 # viz: print


main()
