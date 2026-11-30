import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])                                    # viz: read
    a, b, c, d, e = n // 10000, n // 1000 % 10, n // 100 % 10, n // 10 % 10, n % 10   # viz: split
    total = a + b + c + d + e                           # viz: sum
    rev = e * 10000 + d * 1000 + c * 100 + b * 10 + a   # viz: build
    print(total)
    print(f"{rev:05d}")                                 # viz: print


main()
