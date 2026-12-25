import sys


def board_marks(n, d, jumps):
    # Return (number of marks written, last mark).
    count, mark = 1, jumps[0]
    for i in range(1, n):
        written = jumps[i] - mark >= d
        if written:  # viz: jump
            mark = jumps[i]
            count += 1
    return count, mark


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d = data[0], data[1]
    print(*board_marks(n, d, data[2:2 + n]))


main()
