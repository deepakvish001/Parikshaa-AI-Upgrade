import sys


def three_lengths(start, end):
    total, squares, longest = 0.0, 0.0, 0.0
    for a, b in zip(start, end):
        slide = b - a if b > a else a - b
        total += slide
        squares += slide * slide
        if slide > longest:
            longest = slide
    return total, squares ** 0.5, longest


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d = int(data[at])
        at += 1
        start = [float(x) for x in data[at:at + d]]
        at += d
        end = [float(x) for x in data[at:at + d]]
        at += d
        print("%.6f %.6f %.6f" % three_lengths(start, end))


main()
