import sys


def fewest_moves(board):
    # board is a list of n strings of . # S E. Return the fewest moves, or -1.
    n, m = len(board), len(board[0])
    cells = "".join(board)
    moves = (((1, 0), (-1, 0), (0, 1), (0, -1)), ((1, 1), (1, -1), (-1, 1), (-1, -1)))
    dist = [-1] * (2 * n * m)
    start = 2 * cells.index("S")
    dist[start] = 0
    queue = [start]
    for state in queue:
        v, parity = divmod(state, 2)
        r, c = divmod(v, m)
        for dr, dc in moves[parity]:
            a, b = r + dr, c + dc
            if not (0 <= a < n and 0 <= b < m) or cells[a * m + b] == "#":
                continue
            nxt = 2 * (a * m + b) + 1 - parity
            if dist[nxt] >= 0 or dist[nxt ^ 1] >= 0:
                continue
            dist[nxt] = dist[state] + 1  # viz: move
            if cells[a * m + b] == "E":
                return dist[nxt]
            queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(fewest_moves(data[2:2 + n]))


main()
