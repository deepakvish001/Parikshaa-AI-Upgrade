import sys


def main():
    data = sys.stdin.read().split()
    y = int(data[0])                                # viz: read
    r4, r100, r400 = y % 4, y % 100, y % 400        # viz: rems
    if (r4 == 0 and r100 != 0) or r400 == 0:        # viz: check
        word = "LEAP"                               # viz: leap
    else:
        word = "NOT LEAP"
    print(word)                                     # viz: print


main()
