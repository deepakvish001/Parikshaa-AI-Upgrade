import sys


def main():
    n = int(sys.stdin.read().split()[0])   # viz: read
    d = n % 10                             # viz: last
    r = n // 10                            # viz: rest
    print(d, r)                            # viz: print


main()
