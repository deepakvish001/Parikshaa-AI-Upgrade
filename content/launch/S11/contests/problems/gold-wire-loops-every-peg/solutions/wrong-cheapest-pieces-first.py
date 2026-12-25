import sys


def main():
    data = sys.stdin.read().split()
    R, C = int(data[0]), int(data[1])
    board = data[2:2 + R]
    nums = iter(map(int, data[2 + R:]))
    pieces = []
    for r in range(R):
        for c in range(C - 1):
            price = next(nums)
            if board[r][c] == board[r][c + 1] == ".":
                pieces.append((price, r * C + c, r * C + c + 1))
    for r in range(R - 1):
        for c in range(C):
            price = next(nums)
            if board[r][c] == board[r + 1][c] == ".":
                pieces.append((price, r * C + c, r * C + C + c))
    degree = [0] * (R * C)
    total = 0
    for price, u, v in sorted(pieces):
        if degree[u] < 2 and degree[v] < 2:
            degree[u] += 1
            degree[v] += 1
            total += price
    good = all(degree[r * C + c] == 2 for r in range(R) for c in range(C) if board[r][c] == ".")
    print(total if good else -1)


main()
