import sys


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
    ways[:] = [0] * 10
    if True:
        for start, weight in ((0, 4), (1, 4), (4, 1)):
            walk(start, 1 << start, 1, weight)  # viz: start
    total = 0
    for length in range(m, n + 1):
        total += ways[length]  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    for i in range(int(data[0])):
        print(count_patterns(int(data[1 + 2 * i]), int(data[2 + 2 * i])))


main()
