import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                          # viz: read
    best_d = 0
    best_c = -1
    for d in range(10):
        m = n
        c = 0                                 # viz: copy
        while True:                           # do-while: look at the last digit first, test after
            if m % 10 == d:
                c += 1
            m //= 10
            if m == 0:
                break
        if c > best_c:                        # strictly more: on a tie the smaller d stays
            best_d = d
            best_c = c                        # viz: better
    print(best_d, best_c)                     # viz: print


main()
