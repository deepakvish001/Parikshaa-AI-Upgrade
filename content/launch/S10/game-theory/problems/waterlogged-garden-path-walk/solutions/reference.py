import sys


def shortest_win(n, k, path):
    # path[0..n] has '.' and '#'. Return the smallest winning first move, or 0.
    last = 0
    for x in range(1, n):
        if path[x] == "." and x - last > k:  # viz: tile
            last = x
    return n - last if n - last <= k else 0


def main():
    data = sys.stdin.read().split()
    print(shortest_win(int(data[0]), int(data[1]), data[2]))


main()
