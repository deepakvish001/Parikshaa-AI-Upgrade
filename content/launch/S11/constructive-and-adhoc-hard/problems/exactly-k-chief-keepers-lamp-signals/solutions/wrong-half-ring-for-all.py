import sys


def chief_keepers(n, k):
    # Return n strings of length n, or [] when exactly k chiefs is impossible.
    if k == 2 or (k == 4 and n == 4):
        return []
    board = [["0"] * n for _ in range(n)]
    for j in range(n):
        for i in range(j):
            if j < k and (j - i > k // 2 or (j - i) * 2 == k and i % 2):
                board[j][i] = "1"
            else:
                board[i][j] = "1"
    return ["".join(row) for row in board]
    if k == 4:
        start = ["01001", "00010", "11000", "10100", "01110"]
        core = 5
    else:
        start = ["0"] if k % 2 else ["000011", "100101", "110000", "101000", "011100", "001110"]
        core = k
    board = [["0"] * n for _ in range(n)]
    size = len(start)
    for i in range(size):
        board[i][:size] = start[i]
    while size < core:
        a, b = size, size + 1
        board[a][b] = "1"
        for i in range(size):
            board[i][a] = "1"
            board[b][i] = "1"
        size += 2
    for j in range(size, n):
        for i in range(j):
            board[i][j] = "1"  # viz: rest
    return ["".join(row) for row in board]


def main():
    data = list(map(int, sys.stdin.read().split()))
    for c in range(data[0]):
        board = chief_keepers(data[1 + 2 * c], data[2 + 2 * c])
        if board:
            print("YES")
            print("\n".join(board))
        else:
            print("NO")


main()
