import sys


def main():
    data = sys.stdin.read().split()
    a, b = int(data[0]), int(data[1])     # viz: read
    diff = a - b                          # viz: diff
    gap = abs(diff)                       # viz: absolute
    print(gap)                            # viz: print


main()
