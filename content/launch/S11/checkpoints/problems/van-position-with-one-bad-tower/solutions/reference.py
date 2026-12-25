import sys


def top_two(values):
    first, second, who = -10**18, -10**18, -1
    for i, value in enumerate(values):
        if value > first:
            first, second, who = value, first, i
        elif value > second:
            second = value
    return first, second, who


def count_spots(towers):
    # towers is a list of (x, y, r). Return the number of possible crossings.
    low_u, low_v, high_u, high_v = [], [], [], []
    for x, y, r in towers:
        low_u.append(x + y - r); high_u.append(-x - y - r)  # viz: turn
        low_v.append(x - y - r); high_v.append(y - x - r)
    sides = [top_two(low_u), top_two(high_u), top_two(low_v), top_two(high_v)]

    def crossings(skip):
        a, b, c, d = [second if skip == who else first for first, second, who in sides]
        b, d = -b, -d
        if a > b or c > d:
            return 0
        even_u = b // 2 - (a - 1) // 2
        even_v = d // 2 - (c - 1) // 2
        return even_u * even_v + (b - a + 1 - even_u) * (d - c + 1 - even_v)

    everyone = crossings(-1)
    total = everyone
    for i in range(len(towers)):
        total += crossings(i) - everyone  # viz: skip
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    towers = [tuple(data[1 + 3 * i:4 + 3 * i]) for i in range(data[0])]
    print(count_spots(towers))


main()
