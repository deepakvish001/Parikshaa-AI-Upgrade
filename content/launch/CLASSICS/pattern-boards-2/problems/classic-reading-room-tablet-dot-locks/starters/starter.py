ways = [0] * 10


def walk(at, used, length, weight):
    ways[length] += weight
    for to in range(9):
        if used >> to & 1:
            continue
        r1, c1 = divmod(at, 3)
        r2, c2 = divmod(to, 3)
        if (r1 + r2) % 2 == 0 and (c1 + c2) % 2 == 0 and not used >> ((at + to) // 2) & 1:
            continue
        walk(to, used | 1 << to, length + 1, weight)


def count_patterns(m, n):
    # Return how many patterns have between m and n dots.
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
