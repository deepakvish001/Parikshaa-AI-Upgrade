import sys


def main():
    data = sys.stdin.read().split()
    p, q = int(data[0]), int(data[1])   # viz: read
    temp = p
    p = q
    q = temp                            # viz: swap
    print(p, q)                         # viz: line1
    total = p + q                       # viz: add
    print(total)                        # viz: line2


main()
