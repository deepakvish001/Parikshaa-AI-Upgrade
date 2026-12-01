import sys

sys.setrecursionlimit(10000)


def place_queens(r, n, col_of, col_used, d1, first):
    if r == n:
        if not first:
            first.extend(col_of)
        return 1
    ways = 0
    for c in range(n):
        # Wrong: checks the column and the r + c diagonal only. Two queens on the same r - c diagonal
        # (going down to the right) are not seen, so attacked boards are counted.
        if col_used[c] or d1[r + c]:
            continue
        col_of[r] = c
        col_used[c] = d1[r + c] = True
        ways += place_queens(r + 1, n, col_of, col_used, d1, first)
        col_used[c] = d1[r + c] = False
    return ways


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for q in range(t):
        n = int(data[1 + q])
        first = []
        count = place_queens(0, n, [0] * n, [False] * n, [False] * (2 * n - 1), first)
        out.append(str(count))
        out.append(" ".join(str(c + 1) for c in first) if first else "none")
    sys.stdout.write("\n".join(out) + "\n")


main()
