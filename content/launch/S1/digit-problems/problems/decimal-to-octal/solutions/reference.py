import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                # viz: read
    # find the biggest power of 8 that is not more than n (for n = 0 it stays 1)
    p = 1
    while p <= n // 8:              # same as p * 8 <= n, but p * 8 can never overflow
        p = p * 8                   # viz: power
    # print the octal digits from the biggest place down to the place 1
    while p > 0:
        d = n // p                  # viz: digit
        print(d, end="")
        n = n % p                   # viz: rest
        p = p // 8
    print()                         # viz: done


main()
