import sys


def main():
    from bisect import bisect_left, bisect_right, insort
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    radios = sorted(((int(data[3 + 2 * i]), int(data[2 + 2 * i])) for i in range(n)), reverse=True)
    seen = []
    total = 0
    for reach, at in radios:
        if reach >= d:
            total += bisect_right(seen, at + reach) - bisect_left(seen, at - reach)
            total -= bisect_right(seen, at + d) - bisect_left(seen, at - d)
        insort(seen, at)
    print(total)


main()
