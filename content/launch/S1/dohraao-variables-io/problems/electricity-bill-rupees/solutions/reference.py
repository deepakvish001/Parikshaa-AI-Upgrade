import sys


def main():
    data = sys.stdin.read().split()
    p, c, q = int(data[0]), int(data[1]), int(data[2])     # viz: read
    units = c - p                                           # viz: units
    t = units * q                                           # viz: paise
    rupees = t // 100
    paise = t % 100                                         # viz: split
    print(f"{rupees}.{paise:02d}")                          # viz: print


main()
