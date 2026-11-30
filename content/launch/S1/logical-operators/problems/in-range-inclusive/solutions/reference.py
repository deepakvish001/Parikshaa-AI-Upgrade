import sys


def main():
    data = sys.stdin.read().split()
    x, lo, hi = int(data[0]), int(data[1]), int(data[2])   # viz: read
    if lo <= x and x <= hi:                                # viz: check
        word = "INSIDE"                                    # viz: inside
    else:
        word = "OUTSIDE"
    print(word)                                            # viz: print


main()
