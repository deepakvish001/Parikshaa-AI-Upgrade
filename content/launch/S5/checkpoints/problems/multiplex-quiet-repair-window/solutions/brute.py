import sys


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, day, clean = data[:3]
    busy = [(data[i], data[i + 1] + clean) for i in range(3, 3 + 2 * n, 2)]
    best = 0
    for point in [0] + [end for _, end in busy]:
        if point >= day or any(s <= point < e for s, e in busy):
            continue
        stop = day
        for s, _ in busy:
            if point <= s < stop:
                stop = s
        best = max(best, stop - point)
    print(best)


main()
