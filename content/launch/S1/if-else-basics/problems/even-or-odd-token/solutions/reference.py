import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                      # viz: read
    r = n % 2                             # viz: rem
    if r == 0:                            # viz: check
        word = "EVEN"
    else:
        word = "ODD"
    print(word)                           # viz: print


main()
