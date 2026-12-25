import sys


def night_board(n, T, b, m):
    # b[i], m[i] for i = 1..n. Return a list of (source, first minute).
    order = sorted(range(1, n + 1), key=lambda i: (m[i], -b[i], -i))
    stack = []
    last = None
    for i in order:
        if m[i] == last:
            continue
        last = m[i]
        start = 0  # viz: add
        while stack:
            j, since = stack[-1]
            need = b[j] - b[i] + (1 if i > j else 0)
            start = max(0, -(-need // (m[i] - m[j])))
            if start > since:
                break
            stack.pop()
            start = 0
        if start <= T:
            stack.append((i, start))
    return stack


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, T = data[0], data[1]
    b = [0] + data[2::2]
    m = [0] + data[3::2]
    board = night_board(n, T, b, m)
    print(len(board))
    for entry in board:
        print(*entry)


main()
