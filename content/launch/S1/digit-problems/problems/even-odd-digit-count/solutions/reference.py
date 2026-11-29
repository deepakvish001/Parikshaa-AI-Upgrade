import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                # viz: read
    even = 0
    odd = 0
    if n == 0:
        even = 1                    # 0 is written as one digit 0, and 0 is even; the loop below would not run
    while n > 0:
        d = n % 10                  # viz: digit
        if d % 2 == 0:
            even = even + 1         # viz: even
        else:
            odd = odd + 1           # viz: odd
        n = n // 10                 # viz: cut
    print(even, odd)                # viz: print


main()
