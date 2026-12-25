import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    r, c, a = data[0], data[1], data[2:]
    best = 1
    for start in range(r * c):
        at, size = start, 1
        while True:
            x, y = divmod(at, c)
            up = [(a[p * c + q], p * c + q) for p, q in ((x - 1, y), (x + 1, y), (x, y - 1), (x, y + 1)) if 0 <= p < r and 0 <= q < c and a[p * c + q] > a[at]]
            if not up:
                break
            at = min(up)[1]
            size += 1
        best = max(best, size)
    print(best)


main()
