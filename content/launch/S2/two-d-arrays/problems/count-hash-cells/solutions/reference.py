import sys


def count_hash(g):
    # Every cell of every row: count the trees.
    total = 0
    for r in range(len(g)):
        for c in range(len(g[r])):
            if g[r][c] == "#":
                total += 1
    return total


def best_row(g):
    # best_count starts at -1, so row 0 always becomes the first best. Strict > keeps the first row on a tie.
    best = 0
    best_count = -1
    for r in range(len(g)):
        cnt = 0
        for c in range(len(g[r])):
            if g[r][c] == "#":
                cnt += 1
        if cnt > best_count:  # viz: row
            best_count = cnt
            best = r  # viz: best
    return best + 1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    g = data[2:2 + n]
    print(count_hash(g), best_row(g))


main()
