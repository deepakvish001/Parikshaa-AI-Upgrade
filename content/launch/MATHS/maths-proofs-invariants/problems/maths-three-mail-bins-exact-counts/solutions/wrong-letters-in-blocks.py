import sys


def bin_moves(a, b, c, x, y, z):
    # Return the moves as a string over A, B, C, or "-1".
    have = [a, b, c]
    change = [x - a, y - b, z - c]
    if change == [0, 0, 0]:
        return ""
    if sum(change) != 0 or (change[0] - change[1]) % 3 != 0:
        return "-1"
    if have.count(0) >= 2:
        return "-1"
    total = max(-d for d in change)
    while (change[0] + total) % 3 != 0:
        total += 1
    owed = [(d + total) // 3 for d in change]
    return "A" * owed[0] + "B" * owed[1] + "C" * owed[2]
    moves = []
    while len(moves) < total:
        for i in range(3):
            j, k = (i + 1) % 3, (i + 2) % 3
            if owed[i] and have[j] and have[k]:
                owed[i] -= 1  # viz: move
                have[i] += 2
                have[j] -= 1
                have[k] -= 1
                moves.append("ABC"[i])
                break
    return "".join(moves)


def main():
    a, b, c, x, y, z = map(int, sys.stdin.read().split())
    moves = bin_moves(a, b, c, x, y, z)
    if moves == "-1":
        print(-1)
    else:
        print(len(moves))
        if moves:
            print(moves)


main()
