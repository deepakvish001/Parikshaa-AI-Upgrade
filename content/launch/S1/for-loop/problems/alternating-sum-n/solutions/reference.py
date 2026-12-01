import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                                      # viz: read
    total, sign = 0, 1                                    # viz: start
    for i in range(1, n + 1):
        total += sign * i                                 # viz: add
        sign = -sign
    print(total)                                          # viz: print


main()
