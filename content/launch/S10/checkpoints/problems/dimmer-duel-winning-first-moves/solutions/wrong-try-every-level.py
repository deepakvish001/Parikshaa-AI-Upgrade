import sys


def winning_moves(a):
    # Return the number of winning first moves.
    def grundy(x):
        while x & 1:
            x >>= 1
        return x >> 1

    values = [grundy(x) for x in a]
    total = 0
    for v in values:
        total ^= v
    wins = 0
    for i, x in enumerate(a):
        v = values[i]
        for y in range(x - x // 2, x):
            wins += grundy(y) == v ^ total  # viz: dimmer
    return wins


def main():
    data = sys.stdin.read().split()
    print(winning_moves([int(x) for x in data[1:]]))


main()
