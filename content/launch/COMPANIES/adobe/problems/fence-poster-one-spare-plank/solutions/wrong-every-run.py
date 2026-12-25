import sys


def main():
    data = sys.stdin.read().split()
    n, spare = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:]]
    top = 10 ** 18
    best = 0
    for i in range(n):
        low, second = top, top
        for j in range(i, n):
            x = h[j]
            if x < low:
                low, second = x, low
            elif x < second:
                second = x
            tall = low
            other = spare if second > spare else second
            if other > tall:
                tall = other
            if tall * (j - i + 1) > best:
                best = tall * (j - i + 1)
    print(best)


main()
