import sys


def nearest_bed(px, py, beds):
    # beds is a list of (x, y). Return (bed number, count).
    best, first, count = None, 0, 0
    squares = []
    for i, (x, y) in enumerate(beds, 1):
        dx, dy = x - px, y - py
        squares.append((dx * dx + dy * dy) ** 0.5)  # viz: bed
        if best is None or squares[-1] < best:
            best, first, count = squares[-1], i, 1
        elif squares[-1] == best:
            count += 1
    return first, count


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, px, py = data[:3]
    beds = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(n)]
    print(*nearest_bed(px, py, beds))


main()
