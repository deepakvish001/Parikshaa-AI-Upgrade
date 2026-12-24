import sys


def best_ribbons(t, v, k):
    n = len(t)
    # best[i][j][c]: most joy from guests i .. j-1 with exactly c ribbons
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
                outside = best[m + 1][j]
                for a, inner in enumerate(best[i + 1][m]):
                    if inner < 0:
                        continue
                    for b, outer in enumerate(outside[:top - a]):
                        if outer >= 0 and worth + inner + outer > row[a + b + 1]:
                            row[a + b + 1] = worth + inner + outer
            best[i][j] = row  # viz: range
    answer = best[0][n]
    return answer[k] if k < len(answer) else -1


def main():
    data = sys.stdin.read().split()
    print(best_ribbons(data[2], [int(x) for x in data[3:]], int(data[1])))


main()
