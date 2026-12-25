import sys


def solve(s):
    n = len(s)
    can = [[0] * (n + 1) for _ in range(n + 1)]
    for i in range(n):
        can[i][i + 1] = 1 if s[i] == "M" else 2
    for length in range(2, n + 1):
        for i in range(n - length + 1):
            j = i + length
            got = 0
            for k in range(i + 1, j):
                if can[i][k] & 1 and can[k][j] & 1:
                    got |= 2
                if can[i][k] & 2 and can[k][j] & 2:
                    got |= 1
            can[i][j] = got
    best = [0] + [n] * n
    for j in range(1, n + 1):
        for i in range(j):
            if can[i][j]:
                best[j] = min(best[j], best[i] + 1)
    return best[n]


def main():
    data = sys.stdin.read().split()
    for s in data[1:]:
        print(solve(s))


main()
