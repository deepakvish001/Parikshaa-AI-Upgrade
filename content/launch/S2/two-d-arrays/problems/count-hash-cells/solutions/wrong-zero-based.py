import sys


def count_hash(g):
    total = 0
    for r in range(len(g)):
        for c in range(len(g[r])):
            if g[r][c] == "#":
                total += 1
    return total


def best_row(g):
    # Wrong: finds the right row but returns its 0-based index; the statement counts rows from 1.
    best = 0
    best_count = -1
    for r in range(len(g)):
        cnt = 0
        for c in range(len(g[r])):
            if g[r][c] == "#":
                cnt += 1
        if cnt > best_count:
            best_count = cnt
            best = r
    return best


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    g = data[2:2 + n]
    print(count_hash(g), best_row(g))


main()
