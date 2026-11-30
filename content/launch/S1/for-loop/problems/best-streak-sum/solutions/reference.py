import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                              # viz: read
    cur = 0                                       # best sum of a block that ends today
    best = -1000000001                            # lower than any one day's result
    for i in range(1, n + 1):
        x = int(data[i])                          # viz: take
        if cur > 0:
            cur = cur + x                         # viz: extend
        else:
            cur = x                               # viz: fresh
        if cur > best:
            best = cur                            # viz: best
    print(best)                                   # viz: print


main()
