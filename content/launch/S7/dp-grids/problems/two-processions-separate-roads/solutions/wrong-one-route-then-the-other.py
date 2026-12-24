import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    g = [data[2 + i * m: 2 + (i + 1) * m] for i in range(n)]
    used = set()
    total = 0
    for turn in range(2):
        best = {(0, 0): (g[0][0] if turn == 0 else 0, [(0, 0)])}
        for i in range(n):
            for j in range(m):
                if (i, j) == (0, 0) or ((i, j) in used and (i, j) != (n - 1, m - 1)):
                    continue
                before = [best[c] for c in ((i - 1, j), (i, j - 1)) if c in best]
                if before:
                    value, path = max(before, key=lambda t: t[0])
                    gain = 0 if (i, j) in used else g[i][j]
                    best[(i, j)] = (value + gain, path + [(i, j)])
        if (n - 1, m - 1) in best:
            value, path = best[(n - 1, m - 1)]
            total += value
            used.update(path)
    print(total)


main()
