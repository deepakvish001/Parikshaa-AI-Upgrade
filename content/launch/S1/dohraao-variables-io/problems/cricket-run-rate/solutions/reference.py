import sys


def main():
    data = sys.stdin.read().split()
    r, bl = int(data[0]), int(data[1])      # viz: read
    overs = bl // 6                         # viz: overs
    extra = bl % 6                          # viz: extra
    rate = r * 6 / bl                       # viz: rate
    print(f"{overs}.{extra}")
    print(f"{rate:.2f}")                    # viz: print


main()
