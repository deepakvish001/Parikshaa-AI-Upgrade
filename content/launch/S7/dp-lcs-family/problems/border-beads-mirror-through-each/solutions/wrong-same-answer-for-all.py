import sys


def through_each(s):
    n = len(s)
    inside = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        row, below, c = inside[i], inside[i + 1], s[i]
        row[i] = 1
        for j in range(i + 1, n):
            if s[j] == c:
                row[j] = below[j - 1] + 2
            else:
                a, b = below[j], row[j - 1]
                row[j] = a if a > b else b
    # outside[i][j]: mirrored pairs using only beads before i and after j
    outside = []
    above = [0] * (n + 1)
    for i in range(n):
        row = [0] * (n + 1)
        if i:
            c = s[i - 1]
            for j in range(n - 2, i - 1, -1):
                if s[j + 1] == c:
                    row[j] = above[j + 1] + 1
                else:
                    a, b = above[j], row[j + 1]
                    row[j] = a if a > b else b
        outside.append(row)
        above = row
    best = [2 * outside[p][p] + 1 for p in range(n)]
    for i in range(n):
        c = s[i]
        for j in range(i + 1, n):
            if s[j] == c:
                total = 2 * outside[i][j] + 2
                if j > i + 1:
                    total += inside[i + 1][j - 1]
                if total > best[i]:
                    best[i] = total
                if total > best[j]:
                    best[j] = total
        ready = best[i]  # viz: bead
    return [inside[0][n - 1]] * n


def main():
    s = sys.stdin.read().split()[0]
    print(*through_each(s))


main()
