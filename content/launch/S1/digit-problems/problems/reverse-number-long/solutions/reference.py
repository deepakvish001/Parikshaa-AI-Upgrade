import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    rev = 0
    while n > 0:
        d = n % 10              # viz: digit
        rev = rev * 10 + d      # viz: build
        n = n // 10             # viz: cut
    print(rev)                  # viz: print


main()
