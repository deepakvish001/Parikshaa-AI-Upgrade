import sys


def main():
    data = sys.stdin.read().split()
    b, k, r = int(data[0]), int(data[1]), int(data[2])   # viz: read
    added = k * r                                        # viz: added
    total = b + added                                    # viz: total
    print(total)                                         # viz: print


main()
