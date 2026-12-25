import sys


def main():
    data = sys.stdin.read().split()
    h, w, board = int(data[0]), int(data[1]), data[2:]
    # area[r][c] is the XOR of the values of all tiles above and left of here
    area = [[0] * (w + 1) for _ in range(h + 1)]
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            rest = area[r - 1][c] ^ area[r][c - 1] ^ area[r - 1][c - 1]
            # turning rows s+1..r and columns t+1..c: what the other tiles of the rectangle are worth
            left = set()
            for s in range(r):
                for t in range(c):
                    left.add(rest ^ area[s][c] ^ area[r][t] ^ area[s][t])
            value = 0
            while value in left:
                value += 1
            area[r][c] = rest ^ value
    total = 0
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            if board[r - 1][c - 1] == "#":
                total ^= area[r][c] ^ area[r - 1][c] ^ area[r][c - 1] ^ area[r - 1][c - 1]
    moves = 0
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            if board[r - 1][c - 1] == "#":
                for s in range(r):
                    for t in range(c):
                        if total ^ area[r][c] ^ area[s][c] ^ area[r][t] ^ area[s][t] == 0:
                            moves += 1
    print(moves)


main()
