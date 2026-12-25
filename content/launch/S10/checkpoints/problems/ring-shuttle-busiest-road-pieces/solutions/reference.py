import sys


def busiest_pieces(n, start, end):
    # guest j goes from stop start[j] to stop end[j]. Return (largest load, pieces with it).
    marks = [(0, 0), (n, 0)]
    for a, b in zip(start, end):
        cw = (b - a) % n
        first, length = (a - 1, cw) if cw <= n - cw else (b - 1, n - cw)
        last = first + length
        marks.append((first, 1))
        if last <= n:
            marks.append((last, -1))
        else:
            marks.append((n, -1))
            marks.append((0, 1))
            marks.append((last - n, -1))
    marks.sort()
    best, how, load, seen = 0, 0, 0, 0
    for at, change in marks:
        width = at - seen
        if width > 0:
            if load > best:
                best, how = load, width
            elif load == best:
                how += width
        load += change  # viz: mark
        seen = at
    return best, how


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    start = [int(x) for x in data[2::2]]
    end = [int(x) for x in data[3::2]]
    print(*busiest_pieces(n, start, end))


main()
