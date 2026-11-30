import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    d = int(data[1])            # viz: read
    count = 0
    if n == 0 and d == 0:
        count = 1               # 0 is written as one digit 0, but the loop below would not run for it
    while n > 0:
        last = n % 10           # viz: digit
        if last == d:
            count = count + 1   # viz: match
        n = n // 10             # viz: cut
    print(count)                # viz: print


main()
