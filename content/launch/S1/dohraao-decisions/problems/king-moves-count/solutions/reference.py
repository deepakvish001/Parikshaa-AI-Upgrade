import sys


def main():
    data = sys.stdin.read().split()
    n, r, c = int(data[0]), int(data[1]), int(data[2])            # viz: read
    rows = 1 + (1 if r > 1 else 0) + (1 if r < n else 0)          # viz: rows
    cols = 1 + (1 if c > 1 else 0) + (1 if c < n else 0)          # viz: cols
    moves = rows * cols - 1                                       # viz: moves
    print(moves)                                                  # viz: print


main()
