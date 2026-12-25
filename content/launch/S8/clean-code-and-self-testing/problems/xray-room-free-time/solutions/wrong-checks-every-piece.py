import sys


def main():
    data = sys.stdin.read().split()
    n, start, end = int(data[0]), int(data[1]), int(data[2])
    books = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    cuts = sorted({start, end} | {x for pair in books for x in pair if start < x < end})
    total = best = run = 0
    for a, b in zip(cuts, cuts[1:]):
        if any(l <= a and b <= r for l, r in books):
            run = 0
            continue
        total += b - a
        run += b - a
        best = max(best, run)
    print(total, best)


main()
