import sys


def main():
    data = sys.stdin.read().split()
    a = int(data[0])
    b = int(data[1])                          # viz: read
    best_x = a
    best_s = -1
    for x in range(a, b + 1):
        v = x
        s = 0                                 # viz: start
        while v != 1:
            if v % 2 == 0:
                v //= 2
            else:
                v = 3 * v + 1
            s += 1
        if s > best_s:                        # strictly more: on a tie the smaller x stays
            best_x = x
            best_s = s                        # viz: better
    print(best_x, best_s)                     # viz: print


main()
