import sys


def count_spots(n, x, y, d):
    # bird i stands at (x[i], y[i]) and is heard up to distance d[i]. Return the number of good spots.
    sides = [[], [], [], []]
    for i in range(n):
        u, v = x[i] + y[i], x[i] - y[i]
        sides[0].append(u - d[i])
        sides[1].append(-(u + d[i]))
        sides[2].append(v - d[i])
        sides[3].append(-(v + d[i]))
    best = [(sorted(set(side), reverse=True) + [min(side)])[:2] for side in sides]

    def spots(a, b, c, e):
        b, e = -b, -e
        if a > b or c > e:
            return 0
        even_u = b // 2 - (a - 1) // 2
        even_v = e // 2 - (c - 1) // 2
        return even_u * even_v + (b - a + 1 - even_u) * (e - c + 1 - even_v)

    every = spots(best[0][0], best[1][0], best[2][0], best[3][0])
    total = every
    for i in range(n):
        bound = [best[k][1] if sides[k][i] == best[k][0] else best[k][0] for k in range(4)]
        total += spots(bound[0], bound[1], bound[2], bound[3]) - every  # viz: bird
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(count_spots(n, data[1::3], data[2::3], data[3::3]))


main()
