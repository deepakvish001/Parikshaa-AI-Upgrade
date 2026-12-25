import sys


def swap_sections(p):
    # Return the moves as tuples (a, b, c, d), places numbered from 1.
    p = list(p)
    n = len(p)
    moves = []
    for i in range(n):
        j = p.index(i + 1, i)  # viz: find
        if j == i:
            continue
        s = j - 1
        y = p[s]
        q = p.index(y + 1) if y < n else n
        if q <= j:
            q = j + 1
        p[i:q] = p[j:q] + p[s + 1:j] + p[i:s + 1]
        moves.append((i + 1, s + 1, j + 1, q))
    return moves


def main():
    data = list(map(int, sys.stdin.read().split()))
    at = 1
    for _ in range(data[0]):
        n = data[at]
        moves = swap_sections(data[at + 1:at + 1 + n])
        at += n + 1
        print(len(moves))
        for move in moves:
            print(*move)


main()
