import sys


def best_ribbons(t, v, k):
    # Wrong: after tying i with m, all other ribbons go to one side of it.
    n = len(t)
    best = [[[0] for _ in range(n + 1)] for _ in range(n + 1)]
    for i in range(n - 1, -1, -1):
        for j in range(i + 1, n + 1):
            top = min(k, (j - i) // 2)
            row = [-1] * (top + 1)
            for c, value in enumerate(best[i + 1][j]):
                row[c] = value
            for m in range(i + 1, j):
                if t[i] == t[m]:
                    continue
                worth = v[i] * v[m]
                for side in (best[i + 1][m], best[m + 1][j]):
                    for c, value in enumerate(side[:top]):
                        if value >= 0 and worth + value > row[c + 1]:
                            row[c + 1] = worth + value
            best[i][j] = row
    answer = best[0][n]
    return answer[k] if k < len(answer) else -1


def main():
    data = sys.stdin.read().split()
    print(best_ribbons(data[2], [int(x) for x in data[3:]], int(data[1])))


main()
