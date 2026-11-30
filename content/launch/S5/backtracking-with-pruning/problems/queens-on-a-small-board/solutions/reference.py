import sys

sys.setrecursionlimit(10000)


def place_queens(r, n, col_of, col_used, d1, d2, first):
    # Base case: a queen stands in every row, and each one was checked when it was placed.
    if r == n:
        # Columns are tried from left to right, so the first board found is the first in dictionary order.
        if not first:
            first.extend(col_of)
        return 1  # viz: leaf
    ways = 0
    for c in range(n):
        # Check at once: the column, the r + c diagonal, and the r - c diagonal (shifted by n - 1 to be >= 0).
        if col_used[c] or d1[r + c] or d2[r - c + n - 1]:
            continue
        col_of[r] = c
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = True  # viz: place
        ways += place_queens(r + 1, n, col_of, col_used, d1, d2, first)
        # Backtrack: lift the queen, free its column and both diagonals.
        col_used[c] = d1[r + c] = d2[r - c + n - 1] = False
    return ways


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + q])
        first = []
        count = place_queens(0, n, [0] * n, [False] * n, [False] * (2 * n - 1), [False] * (2 * n - 1), first)
        out.append(str(count))  # viz: answer
        out.append(" ".join(str(c + 1) for c in first) if first else "none")
    sys.stdout.write("\n".join(out) + "\n")


main()
