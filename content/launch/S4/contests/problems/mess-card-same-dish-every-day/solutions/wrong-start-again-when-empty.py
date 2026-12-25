import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, dish, common, length = 0, 0, 0, 0
    for x in a:
        if common & x:
            common &= x
            length += 1
        else:
            common, length = x, 1 if x else 0
        if common:
            low = (common & -common).bit_length()
            if length > best or (length == best and low < dish):
                best, dish = length, low
    print(best, dish)


main()
