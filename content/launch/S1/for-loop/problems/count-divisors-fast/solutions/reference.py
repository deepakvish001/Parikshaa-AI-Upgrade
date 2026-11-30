import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                         # viz: read
    count = 0
    i = 1
    while i * i <= n:
        if n % i == 0:                       # viz: try
            if i == n // i:
                count += 1                   # viz: square
            else:
                count += 2                   # viz: pair
        i += 1
    print(count)                             # viz: print


main()
