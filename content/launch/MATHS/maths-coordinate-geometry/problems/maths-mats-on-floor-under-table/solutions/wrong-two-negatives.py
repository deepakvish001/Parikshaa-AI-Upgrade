import sys


def visible_area(a, b, table):
    # Each rectangle is (x1, y1, x2, y2). Return the visible mat area.
    terms = [(1, [a]), (1, [b]), (-1, [a, b]), (-1, [a, table]), (-1, [b, table]), (1, [a, b, table])]
    total = 0
    for sign, group in terms:
        width = min(r[2] for r in group) - max(r[0] for r in group)
        height = min(r[3] for r in group) - max(r[1] for r in group)
        area = 0 if width * height < 0 else width * height
        total += sign * area  # viz: term
    return total


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    for c in range(data[0]):
        a, b, table = [data[1 + 12 * c + 4 * i:5 + 12 * c + 4 * i] for i in range(3)]
        print(visible_area(a, b, table))


main()
