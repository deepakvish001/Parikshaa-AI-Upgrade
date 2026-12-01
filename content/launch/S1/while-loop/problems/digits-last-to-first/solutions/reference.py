import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                        # viz: read
    digit = n % 10
    line = str(digit)                       # viz: first
    n = n // 10
    while n > 0:
        digit = n % 10
        line = line + " " + str(digit)      # viz: digit
        n = n // 10
    print(line)                             # viz: print


main()
