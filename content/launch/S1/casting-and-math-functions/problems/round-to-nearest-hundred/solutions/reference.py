import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                        # viz: read
    shifted = n + 50                        # viz: shift
    hundreds = shifted // 100               # viz: cut
    rounded = hundreds * 100                # viz: back
    print(rounded)                          # viz: print


main()
