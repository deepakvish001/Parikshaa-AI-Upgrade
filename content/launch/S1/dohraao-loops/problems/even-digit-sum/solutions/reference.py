import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    total = 0
    while n > 0:
        d = n % 10                           # viz: digit
        if d % 2 == 0:
            total += d                       # viz: add
        n //= 10
    print(total)                             # viz: print


main()
