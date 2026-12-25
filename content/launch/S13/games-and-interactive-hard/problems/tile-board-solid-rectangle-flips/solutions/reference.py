import sys
from functools import lru_cache


@lru_cache(None)
def product(a, b, half=4):
    # nim product of two numbers below 256
    if a < 2 or b < 2:
        return a * b
    top_a, low_a = a >> half, a & ((1 << half) - 1)
    top_b, low_b = b >> half, b & ((1 << half) - 1)
    high = product(top_a, top_b, half // 2)
    low = product(low_a, low_b, half // 2)
    cross = product(top_a ^ low_a, top_b ^ low_b, half // 2)
    return ((cross ^ low) << half) ^ low ^ product(high, 1 << (half - 1), half // 2)


def inverse(a):
    # a to the power 254
    result = 1
    for _ in range(7):
        a = product(a, a)
        result = product(result, a)
    return result


def winning_moves(h, w, board):
    # board[r][c] is "#" (black) or "." (white). Return the number of winning first moves.
    total = 0
    for r in range(1, h + 1):
        for c in range(1, w + 1):
            if board[r - 1][c - 1] == "#":
                total ^= product(r & -r, c & -c)
    if total == 0:
        return 0
    gray = [x ^ (x >> 1) for x in range(256)]
    partner = [0] + [product(total, inverse(d)) for d in range(1, 256)]
    # changes[c] has bit v set if some segment that ends in column c changes the value by v
    changes = [0] * (w + 1)
    for c in range(1, w + 1):
        for s in range(c):
            changes[c] |= 1 << (gray[c] ^ gray[s])
    moves = 0
    for r in range(1, h + 1):
        needed = 0
        for s in range(r):
            needed |= 1 << partner[gray[r] ^ gray[s]]
        for c in range(1, w + 1):
            if board[r - 1][c - 1] == "#":
                moves += bin(needed & changes[c]).count("1")  # viz: tile
    return moves


def main():
    data = sys.stdin.read().split()
    print(winning_moves(int(data[0]), int(data[1]), data[2:]))


main()
