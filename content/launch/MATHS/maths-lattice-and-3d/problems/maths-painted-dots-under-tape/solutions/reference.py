import sys


def dots_under(x1, y1, x2, y2):
    # Return the number of lattice points with x + y even on the segment.
    dx, dy = x2 - x1, y2 - y1
    a, b = abs(dx), abs(dy)
    while b:
        a, b = b, a % b
    g = a  # viz: seg
    first = (x1 + y1) % 2
    if g == 0:
        return 1 - first
    if (dx // g + dy // g) % 2 == 0:
        return 0 if first else g + 1
    return (g + 1) // 2 if first else g // 2 + 1


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    out = []
    for i in range(data[0]):
        out.append(dots_under(*data[1 + 4 * i:5 + 4 * i]))
    print(*out, sep="\n")


main()
