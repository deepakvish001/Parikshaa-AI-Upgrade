import sys


def main():
    data = sys.stdin.read().split()
    P, r, t = int(data[0]), int(data[1]), int(data[2])     # viz: read
    big = P * r * t                                        # viz: product
    interest = big // 100                                  # viz: cut
    total = P + interest                                   # viz: total
    print(interest)
    print(total)                                           # viz: print


main()
