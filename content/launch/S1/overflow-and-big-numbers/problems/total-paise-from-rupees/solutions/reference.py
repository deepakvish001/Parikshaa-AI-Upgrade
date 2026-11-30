import sys


def main():
    data = sys.stdin.read().split()
    r = int(data[0])            # viz: read
    paise = r * 100             # viz: convert
    print(paise)                # viz: print


main()
