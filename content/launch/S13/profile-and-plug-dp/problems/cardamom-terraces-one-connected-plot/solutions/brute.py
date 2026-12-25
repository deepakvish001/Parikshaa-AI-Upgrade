import sys


def main():
    data = sys.stdin.read().split()
    n, m, p = int(data[0]), int(data[1]), int(data[2])
    pattern = data[3:3 + p]
    cells = [(i, j) for i in range(n) for j in range(m) if pattern[i % p][j] == "."]
    where = {c: k for k, c in enumerate(cells)}
    near = [0] * len(cells)
    for (i, j), k in where.items():
        for c in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1)):
            if c in where:
                near[k] |= 1 << where[c]
    total = 0
    for pick in range(1, 1 << len(cells)):
        seen = fresh = pick & -pick
        while fresh:
            k = fresh.bit_length() - 1
            fresh ^= 1 << k
            more = near[k] & pick & ~seen
            seen |= more
            fresh |= more
        total += seen == pick
    print(total % (10 ** 9 + 7))


main()
