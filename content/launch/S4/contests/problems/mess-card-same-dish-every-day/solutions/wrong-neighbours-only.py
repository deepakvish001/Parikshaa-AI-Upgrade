import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, dish, length = 0, 0, 0
    for i, x in enumerate(a):
        if not x:
            length = 0
            continue
        length = length + 1 if i and a[i - 1] & x else 1
        common = (a[i - 1] & x) if length > 1 else x
        low = (common & -common).bit_length()
        if length > best or (length == best and low < dish):
            best, dish = length, low
    print(best, dish)


main()
