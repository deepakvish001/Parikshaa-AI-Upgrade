import sys


def main():
    c = int(sys.stdin.read().split()[0])   # viz: read
    f = c * 9 // 5 + 32                    # viz: convert
    print(f)                               # viz: print


main()
