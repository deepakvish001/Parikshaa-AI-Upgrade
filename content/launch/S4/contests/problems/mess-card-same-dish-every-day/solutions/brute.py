import sys


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, dish = 0, 0
    for l in range(n):
        common = (1 << 20) - 1
        for r in range(l, n):
            common &= a[r]
            if common == 0:
                break
            low = 1
            while not common >> (low - 1) & 1:
                low += 1
            length = r - l + 1
            if length > best or (length == best and low < dish):
                best, dish = length, low
    print(best, dish)


main()
