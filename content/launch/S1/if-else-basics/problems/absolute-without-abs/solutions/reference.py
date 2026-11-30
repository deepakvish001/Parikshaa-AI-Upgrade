import sys


def main():
    data = sys.stdin.read().split()
    x = int(data[0])                      # viz: read
    if x < 0:                             # viz: check
        x = -x                            # viz: flip
    print(x)                              # viz: print


main()
