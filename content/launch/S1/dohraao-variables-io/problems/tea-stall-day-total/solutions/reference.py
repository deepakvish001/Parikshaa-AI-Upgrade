import sys


def main():
    data = sys.stdin.read().split()
    c, p, s = int(data[0]), int(data[1]), int(data[2])   # viz: read
    sales = c * p                                        # viz: sales
    closing = s + sales                                  # viz: closing
    print(sales, closing)                                # viz: print


main()
