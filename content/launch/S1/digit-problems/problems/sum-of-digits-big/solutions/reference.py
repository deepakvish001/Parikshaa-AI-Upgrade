import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    total = 0
    while n > 0:
        d = n % 10              # viz: digit
        total = total + d       # viz: add
        n = n // 10             # viz: cut
    print(total)                # viz: print


main()
