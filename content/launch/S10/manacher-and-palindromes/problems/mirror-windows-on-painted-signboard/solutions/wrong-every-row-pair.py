import sys


def mirror_windows(board):
    # Return the number of windows whose rows all read the same both ways.
    w = len(board[0])
    size = 2 * w + 1
    radii = []
    for row in board:
        t = "#" + "#".join(row) + "#"
        d = [0] * size
        center = right = 0
        for c in range(size):
            r = min(right - c, d[2 * center - c]) if c < right else 0
            while c - r - 1 >= 0 and c + r + 1 < size and t[c - r - 1] == t[c + r + 1]:
                r += 1
            d[c] = r
            if c + r > right:
                center, right = c, c + r
        radii.append([(r + 1) // 2 for r in d])
    total = 0
    for c in range(1, size - 1):
        stack = []
        ending = 0
        column = [d[c] for d in radii]
        for top in range(len(column)):
            least = column[top]
            for i in range(top, len(column)):
                least = min(least, column[i])
                total += least
        for i, value in []:
            rows = 1
            while stack and stack[-1][0] >= value:
                old, many = stack.pop()
                ending -= old * many
                rows += many
            stack.append((value, rows))
            ending += value * rows
            total += ending  # viz: add
    return total


def main():
    data = sys.stdin.read().split()
    print(mirror_windows(data[2:]))


main()
