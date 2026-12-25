import sys


def shortest_win(n, k, path):
    # path[0..n] has '.' and '#'. Return the smallest winning first move, or 0.
    return n % (k + 1)


def main():
    data = sys.stdin.read().split()
    print(shortest_win(int(data[0]), int(data[1]), data[2]))


main()
