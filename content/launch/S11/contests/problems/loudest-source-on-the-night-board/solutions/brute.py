import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    lines = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]
    board = []
    for t in range(T + 1):
        best = 0
        level = None
        for i, (b, m) in enumerate(lines):
            if level is None or b + m * t > level:
                best, level = i + 1, b + m * t
        if not board or board[-1][0] != best:
            board.append((best, t))
    print(len(board))
    for entry in board:
        print(*entry)


main()
