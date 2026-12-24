import sys


def fewest_moves(n):
    moves = [0] * (n + 1)
    for x in range(2, n + 1):
        best = moves[x - 1]
        if x % 2 == 0 and moves[x // 2] < best:
            best = moves[x // 2]
        if x % 3 == 0 and moves[x // 3] < best:
            best = moves[x // 3]
        moves[x] = best + 1  # viz: count
    return moves[n]


def main():
    print(fewest_moves(int(sys.stdin.read())))


main()
