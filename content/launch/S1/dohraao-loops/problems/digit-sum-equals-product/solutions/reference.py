import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read
    count = 0
    for x in range(1, n + 1):
        m = x
        s = 0
        p = 1
        while m > 0:
            d = m % 10
            s += d
            p *= d                            # a digit 0 makes p = 0, and it stays 0
            m //= 10
        if s == p:
            count += 1                        # viz: found
    print(count)                              # viz: print


main()
