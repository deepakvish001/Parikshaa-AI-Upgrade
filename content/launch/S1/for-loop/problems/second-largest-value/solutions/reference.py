import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                              # viz: read
    LOW = -1000000001                             # smaller than every allowed reading
    first = LOW
    second = LOW
    for i in range(1, n + 1):
        x = int(data[i])                          # viz: take
        if x > first:
            second = first
            first = x                             # viz: top
        elif x < first and x > second:
            second = x                            # viz: runner
    print("NONE" if second == LOW else second)    # viz: print


main()
