import sys


SMALL = {
    1: [(1, 2)],
    2: [(1, 3), (4, 5)],
    3: [(1, 4), (3, 5), (6, 7)],
    4: [(1, 5), (2, 4), (3, 6), (7, 8)],
    5: [(1, 6), (2, 4), (3, 7), (5, 8), (9, 10)],
}


def nest(left, right, size):
    # pairs around one centre: (left, right), (left + 1, right - 1), ...
    return [(left + i, right - i) for i in range(size)]


def all_pairs(n):
    if n <= 5:
        return SMALL[n]
    s = (n + 1) // 4
    if n % 4 == 0:
        return (nest(4 * s, 8 * s, 2 * s) + nest(1, 4 * s - 2, s - 2) + nest(s + 2, 3 * s - 1, s - 2)
                + [(s - 1, 3 * s), (s, s + 1), (2 * s, 4 * s - 1), (2 * s + 1, 6 * s)])
    if n % 4 == 1:
        return (nest(4 * s + 2, 8 * s + 2, 2 * s) + nest(1, 4 * s, s) + nest(s + 3, 3 * s, s - 2)
                + [(s + 1, s + 2), (2 * s + 1, 6 * s + 2), (2 * s + 2, 4 * s + 1)])
    if n % 4 == 2:
        return (nest(1, 4 * s + 1, 2 * s) + nest(4 * s + 4, 8 * s + 3, s - 1) + nest(5 * s + 3, 7 * s + 2, s - 1)
                + [(2 * s + 1, 6 * s + 2), (4 * s + 2, 6 * s + 3), (4 * s + 3, 8 * s + 5), (7 * s + 3, 7 * s + 4)])
    return (nest(4 * s + 1, 8 * s - 3, 2 * s - 2) + nest(1, 4 * s - 2, s - 2) + nest(s + 2, 3 * s - 1, s - 2)
            + [(s - 1, 3 * s), (s, s + 1), (2 * s, 4 * s - 1), (2 * s + 1, 6 * s - 1), (4 * s, 8 * s - 1)])


def twin_shelf(n, g):
    # g[i] is the distance of pair i, for i = 1..n (g[0] is not used). Return the shelf as a list.
    pair_of = [0] * (n + 1)
    for i in range(1, n + 1):
        pair_of[g[i]] = i
    length = 2 * n if n % 4 < 2 else 2 * n + 1
    shelf = [0] * (4 * n + 5)
    first = 0
    for d in range(n, 0, -1):
        while shelf[first]:
            first += 1
        a = first
        while shelf[a] or shelf[a + d]:
            a += 1
        shelf[a] = shelf[a + d] = pair_of[d]
    while shelf[-1] == 0:
        shelf.pop()
    return shelf


def main():
    g = [int(x) for x in sys.stdin.read().split()]
    shelf = twin_shelf(g[0], g)
    print(len(shelf))
    print(*shelf)


main()
