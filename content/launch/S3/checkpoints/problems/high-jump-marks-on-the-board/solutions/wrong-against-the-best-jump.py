import sys


def board_marks(n, d, jumps):
    # Return (number of marks written, last mark).
    count, mark, best = 1, jumps[0], jumps[0]
    for i in range(1, n):
        if jumps[i] - best >= d:
            mark = jumps[i]
            count += 1
        best = max(best, jumps[i])
    return count, mark


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(*board_marks(n, d, data[2:2 + n]))


main()
