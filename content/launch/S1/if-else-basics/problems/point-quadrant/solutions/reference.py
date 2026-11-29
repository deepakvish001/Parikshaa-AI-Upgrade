import sys


def main():
    data = sys.stdin.read().split()
    x, y = int(data[0]), int(data[1])     # viz: read
    if x > 0:                             # viz: check-x
        if y > 0:
            q = 1
        else:
            q = 4
    else:
        if y > 0:                         # viz: check-y
            q = 2                         # viz: pick
        else:
            q = 3
    print(q)                              # viz: print


main()
