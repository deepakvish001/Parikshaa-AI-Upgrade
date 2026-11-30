import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                              # viz: read
    prev = -1                                     # lower than every allowed count
    run = 0
    best = 0
    for i in range(1, n + 1):
        x = int(data[i])                          # viz: take
        if x > prev:
            run += 1                              # viz: grow
        else:
            run = 1                               # viz: reset
        if run > best:
            best = run                            # viz: best
        prev = x
    print(best)                                   # viz: print


main()
