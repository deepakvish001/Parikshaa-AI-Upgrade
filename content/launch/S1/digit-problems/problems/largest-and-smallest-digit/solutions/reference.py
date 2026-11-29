import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])            # viz: read
    largest = 0                 # a digit is never below 0
    smallest = 9                # a digit is never above 9
    if n == 0:
        smallest = 0            # 0 is one digit 0, but the loop below would not run for it
    while n > 0:
        d = n % 10              # viz: digit
        if d > largest:
            largest = d         # viz: big
        if d < smallest:
            smallest = d        # viz: small
        n = n // 10             # viz: cut
    print(largest, smallest)    # viz: print


main()
