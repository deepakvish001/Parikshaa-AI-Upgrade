import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                              # viz: read
    low = 1000000001                              # higher than every allowed price
    best = 0
    for i in range(1, n + 1):
        p = int(data[i])                          # viz: take
        if p - low > best:
            best = p - low                        # viz: profit
        if p < low:
            low = p                               # viz: low
    print(best)                                   # viz: print


main()
