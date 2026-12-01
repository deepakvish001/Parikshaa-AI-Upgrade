import sys


def main():
    data = sys.stdin.read().split()
    p = int(data[0])                                     # viz: read
    if p >= 1000000:                                     # viz: tier
        rate = 5
    elif p >= 100000:
        rate = 4
    else:
        rate = 3
    interest = p * rate // 100                           # viz: interest
    print(interest)                                      # viz: print


main()
